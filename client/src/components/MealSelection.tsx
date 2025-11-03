import { useState } from "react";
import { Sunrise, Sun, Cookie, Moon, ChevronDown, ChevronUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

type MealType = "breakfast" | "lunch" | "snacks" | "dinner";

interface MenuItem {
  id: string;
  name: string;
  description?: string;
}

interface MealCategory {
  type: MealType;
  title: string;
  icon: any;
  items: MenuItem[];
}

interface MealSelectionProps {
  date?: string;
  onSelectionChange?: (selections: Record<MealType, string[]>) => void;
  initialSelections?: Record<MealType, string[]>;
}

export default function MealSelection({
  date = new Date().toLocaleDateString(),
  onSelectionChange,
  initialSelections = { breakfast: [], lunch: [], snacks: [], dinner: [] },
}: MealSelectionProps) {
  const [selections, setSelections] = useState<Record<MealType, string[]>>(initialSelections);
  const [openSections, setOpenSections] = useState<Record<MealType, boolean>>({
    breakfast: true,
    lunch: true,
    snacks: true,
    dinner: true,
  });

  const mealCategories: MealCategory[] = [
    {
      type: "breakfast",
      title: "Breakfast",
      icon: Sunrise,
      items: [
        { id: "idli", name: "Idli Sambar", description: "Steamed rice cakes with lentil curry" },
        { id: "poha", name: "Poha", description: "Flattened rice with vegetables" },
        { id: "upma", name: "Upma", description: "Semolina porridge" },
        { id: "paratha", name: "Paratha with Curd", description: "Flatbread with yogurt" },
      ],
    },
    {
      type: "lunch",
      title: "Lunch",
      icon: Sun,
      items: [
        { id: "rice", name: "Rice with Dal", description: "Steamed rice with lentils" },
        { id: "roti", name: "Roti with Paneer Curry", description: "Wheat bread with cottage cheese curry" },
        { id: "biryani", name: "Veg Biryani", description: "Aromatic rice with vegetables" },
        { id: "thali", name: "North Indian Thali", description: "Complete meal platter" },
      ],
    },
    {
      type: "snacks",
      title: "Evening Snacks",
      icon: Cookie,
      items: [
        { id: "samosa", name: "Samosa", description: "Fried pastry with potato filling" },
        { id: "pakora", name: "Pakora", description: "Vegetable fritters" },
        { id: "sandwich", name: "Veg Sandwich", description: "Grilled vegetable sandwich" },
        { id: "tea", name: "Tea & Biscuits", description: "Hot tea with cookies" },
      ],
    },
    {
      type: "dinner",
      title: "Dinner",
      icon: Moon,
      items: [
        { id: "chapati", name: "Chapati with Curry", description: "Whole wheat bread with mixed veg curry" },
        { id: "dosa", name: "Dosa", description: "Crispy rice crepe" },
        { id: "pulao", name: "Jeera Rice with Raita", description: "Cumin rice with yogurt sauce" },
        { id: "soup", name: "Soup & Bread", description: "Hot soup with bread rolls" },
      ],
    },
  ];

  const handleItemToggle = (mealType: MealType, itemId: string) => {
    setSelections((prev) => {
      const currentSelections = prev[mealType];
      const newSelections = currentSelections.includes(itemId)
        ? currentSelections.filter((id) => id !== itemId)
        : [...currentSelections, itemId];

      const updated = { ...prev, [mealType]: newSelections };
      onSelectionChange?.(updated);
      return updated;
    });
  };

  const toggleSection = (mealType: MealType) => {
    setOpenSections((prev) => ({ ...prev, [mealType]: !prev[mealType] }));
  };

  return (
    <div className="space-y-4">
      <div className="rounded-lg bg-muted p-4 text-center">
        <p className="text-sm text-muted-foreground">Menu for</p>
        <p className="text-lg font-semibold">{date}</p>
      </div>

      {mealCategories.map((category) => {
        const Icon = category.icon;
        const isOpen = openSections[category.type];
        const selectedCount = selections[category.type].length;

        return (
          <Collapsible
            key={category.type}
            open={isOpen}
            onOpenChange={() => toggleSection(category.type)}
          >
            <Card>
              <CollapsibleTrigger asChild>
                <Button
                  variant="ghost"
                  className="w-full justify-between p-6 hover-elevate"
                  data-testid={`button-meal-${category.type}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="text-left">
                      <h3 className="font-semibold">{category.title}</h3>
                      {selectedCount > 0 && (
                        <p className="text-sm text-muted-foreground">
                          {selectedCount} item{selectedCount > 1 ? "s" : ""} selected
                        </p>
                      )}
                    </div>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="h-5 w-5" />
                  ) : (
                    <ChevronDown className="h-5 w-5" />
                  )}
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div className="space-y-2 border-t px-6 pb-4 pt-4">
                  {category.items.map((item) => {
                    const isSelected = selections[category.type].includes(item.id);
                    return (
                      <div
                        key={item.id}
                        className="flex items-start gap-3 rounded-lg p-3 hover-elevate"
                        onClick={() => handleItemToggle(category.type, item.id)}
                        data-testid={`item-${category.type}-${item.id}`}
                      >
                        <Checkbox
                          checked={isSelected}
                          onCheckedChange={() => handleItemToggle(category.type, item.id)}
                          data-testid={`checkbox-${category.type}-${item.id}`}
                        />
                        <div className="flex-1 cursor-pointer">
                          <p className="font-medium">{item.name}</p>
                          {item.description && (
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CollapsibleContent>
            </Card>
          </Collapsible>
        );
      })}
    </div>
  );
}
