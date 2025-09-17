import { CategoriesSection } from "../sections/categories-section";

interface HomeViewProps {
  categoryID?: string;
}

export const HomeView = ({ categoryID }: HomeViewProps) => {
  return (
    <div className="max-w-[2400px] mx-auto mb-10 px-4 pt-2.5 flex flex-col gap-y-6">
      <CategoriesSection categoryID={categoryID} />
    </div>
  );
};
