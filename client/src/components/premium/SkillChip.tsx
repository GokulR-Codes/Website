import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface SkillChipProps {
  name: string;
  icon?: LucideIcon;
  category?: string;
  index?: number;
}

export function SkillChip({ name, icon: Icon, category, index = 0 }: SkillChipProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.05, y: -2 }}
      className="group"
    >
      <div className="glass-card px-4 py-3 flex items-center gap-2 cursor-pointer hover:border-primary/50 transition-colors">
        {Icon && (
          <Icon className="w-4 h-4 text-primary group-hover:text-accent transition-colors" />
        )}
        <span className="text-sm font-medium text-foreground">{name}</span>
        {category && (
          <span className="ml-auto text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
            {category}
          </span>
        )}
      </div>
    </motion.div>
  );
}
