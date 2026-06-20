import { motion } from "framer-motion";
import { Award, Trophy, Star, Zap } from "lucide-react";

interface Achievement {
  year: string;
  title: string;
  description: string;
  type: "award" | "recognition" | "milestone" | "funding";
}

interface AchievementTimelineProps {
  achievements: Achievement[];
}

const iconMap = {
  award: Award,
  recognition: Trophy,
  milestone: Star,
  funding: Zap,
};

export function AchievementTimeline({ achievements }: AchievementTimelineProps) {
  return (
    <div className="relative">
      {/* Timeline Line */}
      <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-transparent" />

      {/* Timeline Items */}
      <div className="space-y-8">
        {achievements.map((achievement, idx) => {
          const Icon = iconMap[achievement.type];
          const isEven = idx % 2 === 0;

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: isEven ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className={`flex items-center gap-6 ${isEven ? "flex-row" : "flex-row-reverse"}`}
            >
              {/* Content */}
              <div className="flex-1">
                <div className="glass-card p-6">
                  <div className="flex items-start gap-3 mb-2">
                    <Icon className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-sm font-semibold text-accent">
                        {achievement.year}
                      </p>
                      <h4 className="text-lg font-bold text-foreground">
                        {achievement.title}
                      </h4>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {achievement.description}
                  </p>
                </div>
              </div>

              {/* Timeline Dot */}
              <div className="relative z-10 flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent p-0.5 flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </div>

              {/* Spacer for layout */}
              <div className="flex-1" />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
