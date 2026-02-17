"use client";
import AbilityCard from "@/components/ability-card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEffect, useState } from "react";

export interface Ability {
  name: string;
  url: string;
}

const Home = () => {
  const [abilityList, setAbilityList] = useState<Ability[]>([]);
  const [randomAbilities, setRandomAbilities] = useState<Ability[]>([]);
  const [abilityCount, setAbilityCount] = useState<number>(1);

  useEffect(() => {
    const localCount = localStorage.getItem("abilityCount");
    const initialCount = localCount ? Number(localCount) : 1;
    setAbilityCount(initialCount);
    const fetchAbilities = async () => {
      const response = await fetch(
        "https://pokeapi.co/api/v2/ability?limit=400&offset=0",
      );
      const abilities = await response.json();
      setAbilityList(abilities.results);
    };
    fetchAbilities();
  }, []);

  const getRandomAbility = () => {
    const randomIndex = Math.floor(Math.random() * abilityList.length);
    return abilityList[randomIndex];
  };

  const randomizeAbilities = (count: number) => {
    const newRandomAbilities: Ability[] = [];
    for (let i = 0; i < count; i++) {
      const newAbility = getRandomAbility();
      const isDuplicate = newRandomAbilities.some(
        (ability) => ability.name === newAbility.name,
      );
      if (isDuplicate) {
        i--;
        continue;
      }

      newRandomAbilities.push(newAbility);
    }
    setRandomAbilities(newRandomAbilities);
  };

  return (
    <div className="w-full">
      <div className="flex items-center h-16 bg-white/20">
        <h1 className="font-bold text-2xl mx-10 text-center w-full">
          Pokémon Ability Randomizer
        </h1>
      </div>
      <div className="flex items-center gap-10 justify-center mt-10">
        <div className="flex items-center gap-4">
          <p>Number of Abilities</p>
          <Select
            value={abilityCount.toString()}
            onValueChange={(value) => {
              const count = Number(value);
              setAbilityCount(count);
              localStorage.setItem("abilityCount", count.toString());
            }}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="w-10">
              <SelectItem value="1">1</SelectItem>
              <SelectItem value="2">2</SelectItem>
              <SelectItem value="3">3</SelectItem>
              <SelectItem value="4">4</SelectItem>
              <SelectItem value="5">5</SelectItem>
              <SelectItem value="6">6</SelectItem>
              <SelectItem value="7">7</SelectItem>
              <SelectItem value="8">8</SelectItem>
              <SelectItem value="9">9</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button onClick={() => randomizeAbilities(abilityCount)}>
          Randomize
        </Button>
      </div>
      {randomAbilities.length > 0 && (
        <div className="flex flex-wrap items-start justify-center gap-5 mt-10">
          {randomAbilities.map((ability, index) => (
            <div key={index}>
              <AbilityCard
                ability={ability}
                getRandomAbility={getRandomAbility}
                setRandomAbilities={setRandomAbilities}
                idx={index + 1}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
