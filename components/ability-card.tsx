"use client";
import { Ability } from "@/app/page";
import { Card, CardContent, CardHeader } from "./ui/card";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { LoaderCircle } from "lucide-react";

interface Props {
  ability: Ability;
  getRandomAbility: () => Ability;
  setRandomAbilities: React.Dispatch<React.SetStateAction<Ability[]>>;
  idx: number;
}

const AbilityCard = ({
  ability,
  getRandomAbility,
  setRandomAbilities,
  idx,
}: Props) => {
  const [abilityDetails, setAbilityDetails] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    setAbilityDetails(null); // Reset details when ability changes
    setIsLoading(true);
    const fetchAbilityDetails = async () => {
      const response = await fetch(ability.url);
      const details = await response.json();
      console.log(details);

      if (!details.is_main_series) {
        replaceAbility();
        return;
      }

      setAbilityDetails(details);
    };
    fetchAbilityDetails();
    setTimeout(() => {
      setIsLoading(false);
    }, 100 * idx);
  }, [ability]);

  const replaceAbility = () => {
    const newAbility = getRandomAbility();
    setRandomAbilities((prev) =>
      prev.map((a) => (a.name === ability.name ? newAbility : a)),
    );
  };

  const getEnglish = (list: any[]) => {
    const englishEntry = list.find((item) => item.language.name === "en");
    return englishEntry ? englishEntry : null;
  };

  if (!abilityDetails || isLoading) {
    return (
      <Card className="w-100 h-64">
        <CardContent className="h-full">
          <div className="flex w-full h-full items-center justify-center">
            <LoaderCircle size={24} className="animate-spin" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-100 h-full">
      <CardHeader>
        <h2 className="text-2xl font-bold w-full text-center">
          {abilityDetails
            ? getEnglish(abilityDetails.names)?.name
            : ability.name}
        </h2>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center gap-5">
          <p className="text-center h-32 overflow-auto px-3 scrollbar-thin scrollbar-thumb-neutral-300 scrollbar-track-transparent scrollbar-">
            {abilityDetails
              ? getEnglish(abilityDetails.effect_entries)?.short_effect ||
                "No description available."
              : "No description available."}
          </p>
          <Button className="w-full" onClick={replaceAbility}>
            Reroll
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default AbilityCard;
