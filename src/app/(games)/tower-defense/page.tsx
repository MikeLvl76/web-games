"use client";

import { useState } from "react";
import TowerDefenseGame from "./game";
import GameMenu from "@/components/custom/menu";

type Config = {
  enableTime: boolean;
  enemyCount: "unlimited" | number;
};

export default function Page() {
  const [startGame, setStartGame] = useState(false);
  const [config, setConfig] = useState<Config>({
    enableTime: true,
    enemyCount: "unlimited",
  });

  return (
    <div>
      {startGame ? (
        <TowerDefenseGame {...config} />
      ) : (
        <GameMenu
          gameName="Tower defense"
          description="Prevent enemies from reaching your tower."
          onStart={() => {
            setStartGame(true);
          }}
          selectors={[
            {
              label: "Enemy count",
              items: [
                {
                  value: "1000",
                  text: "1000",
                },
                {
                  value: "2000",
                  text: "2000",
                },
                {
                  value: "5000",
                  text: "5000",
                },
                {
                  value: "10000",
                  text: "10000",
                },
                {
                  value: "20000",
                  text: "20000",
                },
                {
                  value: "30000",
                  text: "30000",
                },
                {
                  value: "unlimited",
                  text: "Unlimited",
                },
              ],
              onValueChange: (value: string) =>
                setConfig((prev) => ({
                  ...prev,
                  enemyCount: value === "unlimited" ? value : Number(value),
                })),
            },
          ]}
          inputs={[
            {
              label: "Time",
              inputProps: {
                type: "checkbox",
                checked: config.enableTime,
                onChange: () =>
                  setConfig((prev) => ({
                    ...prev,
                    enableTime: !prev.enableTime,
                  })),
                className: "w-4 h-4 hover:cursor-pointer",
              },
            },
          ]}
        />
      )}
    </div>
  );
}
