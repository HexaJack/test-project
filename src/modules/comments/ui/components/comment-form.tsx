import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { UserAvatar } from "@/components/user-avatar";
import { useUser, useClerk } from "@clerk/nextjs";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { trpc } from "@/trpc/client";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";

interface CommentFormProps {
  videoId: string;
  parentId?: string;
  onCancel?: () => void;
  onSuccess?: () => void;
  variant?: "reply" | "comment";
}

export const CommentForm = ({
  videoId,
  onSuccess,
  onCancel,
  variant = "comment",
  parentId,
}: CommentFormProps) => {
  const { user } = useUser();

  const clerk = useClerk();
  const utils = trpc.useUtils();

  const create = trpc.comments.create.useMutation({
    onSuccess: () => {
      utils.comments.getMany.invalidate({ videoId });
      utils.comments.getMany.invalidate({ videoId, parentId });
      form.reset();
      toast.success("Comment created successfully");
      onSuccess?.();
    },
    onError: (error) => {
      toast.error("Something went wrong");
      if (error.data?.code === "UNAUTHORIZED") {
        clerk.openSignIn();
      }
    },
  });

  // 클라이언트 폼에서 필요한 필드만: videoId, parentId, value
  const formSchema = z.object({
    videoId: z.string().uuid(),
    // DB는 uuid | null, 폼에서는 undefined도 올 수 있으니 nullish로 허용
    parentId: z.string().uuid().nullish(),
    value: z.string().min(1, "Please enter a comment"),
  });

  type CommentFormInput = z.infer<typeof formSchema>;

  const form = useForm<CommentFormInput>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      videoId,
      parentId,
      value: "",
    },
  });

  const handleSubmit = async (values: CommentFormInput) => {
    create.mutate(values);
  };
  const handleCancel = () => {
    form.reset();
    onCancel?.();
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="flex gap-4 grounp"
      >
        <UserAvatar
          size="lg"
          imageUrl={user?.imageUrl || "/user-placeholder.svg"}
          name={user?.username || "User"}
        />
        <div className="flex-1">
          <FormField
            control={form.control}
            name="value"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Textarea
                    {...field}
                    placeholder={
                      variant === "reply"
                        ? "Reply to this comment.."
                        : "Add a comment..."
                    }
                    className="resize-none bg-transparent overflow-hidden min-h-0"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="justify-end gap-2 mt-2 flex">
            {onCancel && (
              <Button variant="ghost" type="button" onClick={handleCancel}>
                Cancel
              </Button>
            )}
            <Button disabled={create.isPending} type="submit" size={"sm"}>
              {variant === "reply" ? "Reply" : "Comment"}
            </Button>
          </div>
        </div>
      </form>
    </Form>
  );
};
