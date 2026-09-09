import TimerUseEffect from "./example";
import { Card, CardContent } from "@/components/ui/card";
import styles from "./example.module.css";

export default function ContainerUseEffectDependency() {
  return (
    <div className="relative z-10 flex w-full max-w-md flex-col items-center gap-6">
      <Card className="relative z-10 w-full max-w-sm border border-emerald-400 bg-transparent shadow-lg shadow-emerald-400/40 backdrop-blur-md transition-all duration-300">
        <CardContent className="flex flex-col items-center justify-center gap-6 py-6">
          <div className={styles.wrapper}>
            <TimerUseEffect />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
