"use client";

import GameDetails from "@/components/custom/game/details";
import P5Sketch from "@/components/custom/p5-sketch";
import { Button } from "@/components/ui/button";
import { EnemyGenerator } from "@/lib/p5/tower-defense/enemy-generator";
import { Tower } from "@/lib/p5/tower-defense/tower";
import { stringifyTime } from "@/lib/utils";
import {
  Gamepad2Icon,
  InfoIcon,
  RotateCcwIcon,
  SettingsIcon,
} from "lucide-react";
import p5 from "p5";
import { useCallback, useEffect, useRef, useState } from "react";

type Props = {
  enableTime: boolean;
  enemyCount: "unlimited" | number;
};

export default function TowerDefenseGame({ enableTime, enemyCount }: Props) {
  const [refresh, setRefresh] = useState(0);
  const [timer, setTimer] = useState<{ value: number; text: string }>({
    value: 0,
    text: stringifyTime(0),
  });
  const [gameOver, setGameOver] = useState(false);
  const dataRef = useRef<{
    time: number;
    interval: NodeJS.Timeout | null;
    score: number;
    fired: number;
    fireRate: number;
    killed: number;
  }>({ time: 0, interval: null, score: 0, fireRate: 0, fired: 0, killed: 0 });

  useEffect(() => {
    if (!enableTime) return;

    dataRef.current.time = timer.value;
  }, [enableTime, timer]);

  useEffect(() => {
    if (gameOver || !enableTime) return;

    if (dataRef.current.interval) clearInterval(dataRef.current.interval);

    dataRef.current.interval = setInterval(() => {
      setTimer((prev) => ({
        value: prev.value + 1,
        text: stringifyTime(prev.value + 1),
      }));
    }, 1000);

    return () => clearInterval(dataRef.current.interval!);
  }, [enableTime, gameOver]);

  const sketch = useCallback((p: p5) => {
    let tower: Tower | null;
    let generator: EnemyGenerator | null;

    p.setup = () => {
      const div = document.getElementById("p5-container");
      p.createCanvas(
        div?.offsetWidth ?? p.windowWidth * 0.5,
        div?.offsetHeight ?? p.windowHeight * 0.8,
      );
      p.background(0);
      p.frameRate(60);
      tower = new Tower(p, 80);
      generator = new EnemyGenerator(p, enemyCount, 50, tower);
    };

    p.draw = () => {
      p.background(0);

      if (!tower || !generator) return;

      if (dataRef.current.score > 0 && dataRef.current.score % 750 === 0) {
        tower.increaseFireRate();
      }

      if (dataRef.current.killed > 0 && dataRef.current.killed % 1000 === 0) {
        generator.increaseSpeed();
      }

      tower.fire();
      dataRef.current.fireRate = tower.firerate;
      dataRef.current.fired = tower.bulletsFired;
      tower.manage();
      tower.draw();

      dataRef.current.killed = generator.killed;
      generator.generate();
      generator.manage(tower.bullets, () => {
        p.noLoop();
        setGameOver(true);
        p.background(0);
        p.fill(127, 0, 0);
        p.textAlign(p.CENTER);
        p.textSize(32);
        p.text("Game over", p.width / 2, p.height / 2);
      });

      dataRef.current.score = Math.floor(
        (generator.killed * generator.killed) /
          ((tower.bulletsFired + dataRef.current.time) / 2 + 1),
      );
    };
  }, []);

  return (
    <div className="flex flex-row justify-center gap-8 p-2">
      <div className="flex w-[80%] justify-end">
        <P5Sketch sketch={sketch} refresh={refresh} />
      </div>
      <div className="flex w-[20%]">
        <GameDetails
          sections={[
            {
              title: "Controls",
              icon: Gamepad2Icon,
              iconProps: { fill: "black", color: "black" },
              content: {
                infos: ["Move mouse to aim while shooting."],
                elements: [],
              },
            },
            {
              title: "Game infos",
              icon: InfoIcon,
              iconProps: { fill: "#3A79BA", color: "black" },
              content: {
                infos: [
                  `Score: ${dataRef.current.score}`,
                  `Total enemies: ${enemyCount === "unlimited" ? "Unlimited" : enemyCount}`,
                  `Fire rate: ${Math.floor(1000 / dataRef.current.fireRate)} bullets/sec`,
                  `Bullets fired: ${dataRef.current.fired}`,
                  `Enemies killed: ${dataRef.current.killed}`,
                  enableTime ? `Time: ${timer.text}` : "Time disabled",
                ],
                elements: [],
              },
            },
            {
              title: "Options",
              icon: SettingsIcon,
              iconProps: { fill: "#aaaaaa", color: "black" },
              content: {
                infos: [],
                elements: [
                  <Button
                    key="restart-button"
                    variant="default"
                    className="flex w-fit h-fit p-2 bg-blue-400 rounded-md hover:cursor-pointer"
                    onClick={() => {
                      Object.assign(dataRef.current, {
                        score: 0,
                        fired: 0,
                        killed: 0,
                      });
                      setRefresh((prev) => prev + 1);
                      setGameOver(false);
                      setTimer({ value: 0, text: stringifyTime(0) });
                      clearInterval(dataRef.current.interval!);
                      dataRef.current.interval = setInterval(() => {
                        setTimer((prev) => ({
                          value: prev.value + 1,
                          text: stringifyTime(prev.value + 1),
                        }));
                      }, 1000);
                    }}
                  >
                    <p className="text-white font-bold text-md text-center">
                      Restart
                    </p>
                    <RotateCcwIcon color="white" size={32} />
                  </Button>,
                ],
              },
            },
          ]}
        />
      </div>
    </div>
  );
}
