import { CategoryGrid } from "../../entities/category-grid/CategoryGrid";
import { ListingCard } from "../../entities/ListingCard/ListingCard";
import Button from "../../shared/ui/Button/Button";
import ChevronRight from "../../public/assets/icons/chevron-right.svg?react";

type CategoryListProps = {
  items: User[];
  name: string;
  onClick?: () => void;
};

export const CategoryList = ({
  items = [],
  name,
  onClick,
}: CategoryListProps) => {
  return (
    <CategoryGrid
      name={name}
      button={
        onClick ? (
          <Button
            text="Смотреть все"
            onClick={onClick}
            color="tertiary"
            endIcon={<ChevronRight />}
          ></Button>
        ) : null
      }
    >
      {items.map((user) => (
        <ListingCard
          userId={user.id}
          key={user.id}
          avatarUrl={user.avatarUrl}
          name={user.name}
          location={user.location}
          age={user.age}
          skillCanTeach={user.skillCanTeach}
          subcategoriesWantToLearn={user.subcategoriesWantToLearn}
        />
      ))}
    </CategoryGrid>
  );
};
