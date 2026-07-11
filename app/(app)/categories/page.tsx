"use client";

import { CATEGORIES } from "@/data/categories";
import { useSkillMaxer } from "@/hooks/use-skillmaxer";
import { CategoryCard } from "@/components/categories/category-card";

export default function CategoriesPage() {
  const { stats } = useSkillMaxer();

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Categories</h1>
        <p className="mt-1 text-muted-foreground">
          Ten areas of life, ten skills each. Balanced growth across all of them
          raises your Overall Level fastest.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {CATEGORIES.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
            stats={stats.categoryStats[category.id]}
          />
        ))}
      </div>
    </div>
  );
}
