import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";

interface MetricCounterProps {
  value: string | number;
  label: string;
  suffix?: string;
  index?: number;
}

export function MetricCounter({
  value,
  label,
  suffix = "",
  index = 0,
}: MetricCounterProps) {
  const count = useMotionValue(0);
  
  // Parse string values like "500K+" to get the numeric part
  const numValue = typeof value === 'string' 
    ? parseInt(value.replace(/[^0-9]/g, '')) || 0
    : value;
  
  const rounded = useTransform(count, (latest) =>
    Math.round(latest).toLocaleString()
  );

  useEffect(() => {
    const animation = animate(count, numValue, {
      duration: 2,
      delay: index * 0.1,
    });

    return animation.stop;
  }, [count, numValue, index]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="text-center"
    >
      <div className="glass-card p-6 md:p-8">
        <div className="flex items-baseline justify-center gap-1 mb-2">
          <motion.span className="text-4xl md:text-5xl font-bold text-primary">
            {rounded}
          </motion.span>
          <span className="text-2xl md:text-3xl text-accent">{typeof value === 'string' ? value.replace(/^\d+/, '') : suffix}</span>
        </div>
        <p className="text-sm md:text-base text-muted-foreground font-medium">
          {label}
        </p>
      </div>
    </motion.div>
  );
}
