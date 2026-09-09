import CounterUseState from "./example";
import { Card, CardContent } from "@/components/ui/card";
import styles from "./example.module.css";

export default function ContainerUseStateCounter() {
  return (
    <div className="relative z-10 flex w-full max-w-md flex-col items-center gap-6">
      <Card className="relative z-10 w-full max-w-sm border border-cyan-400 bg-transparent shadow-lg shadow-cyan-400/40 backdrop-blur-md transition-all duration-300">
        <CardContent className="flex flex-col items-center justify-center gap-6 p-4 font-medium">
          <div className={styles.wrapper}>
            <CounterUseState />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
