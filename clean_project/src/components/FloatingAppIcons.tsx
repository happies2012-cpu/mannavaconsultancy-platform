import { motion } from "framer-motion";
import {
    GraduationCap,
    Plane,
    Code2,
    Briefcase,
    FileCheck2,
    Globe2,
    IdCard,
    Landmark
} from "lucide-react";

const icons = [
    { Icon: GraduationCap, color: "text-blue-400", delay: 0, x: "10%", y: "20%" },
    { Icon: Plane, color: "text-orange-400", delay: 2, x: "85%", y: "15%" },
    { Icon: Code2, color: "text-green-400", delay: 4, x: "15%", y: "75%" },
    { Icon: Briefcase, color: "text-purple-400", delay: 6, x: "80%", y: "80%" },
    { Icon: FileCheck2, color: "text-yellow-400", delay: 1, x: "50%", y: "10%" },
    { Icon: Globe2, color: "text-cyan-400", delay: 3, x: "90%", y: "50%" },
    { Icon: IdCard, color: "text-red-400", delay: 5, x: "5%", y: "50%" },
    { Icon: Landmark, color: "text-rose-400", delay: 7, x: "40%", y: "90%" },
];

const FloatingAppIcons = () => {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
            {icons.map((item, index) => (
                <motion.div
                    key={index}
                    className={`absolute ${item.color} opacity-60`}
                    style={{ left: item.x, top: item.y }}
                    animate={{
                        y: [-20, 20, -20],
                        rotate: [0, 10, -10, 0],
                        scale: [1, 1.1, 1],
                    }}
                    transition={{
                        duration: 5 + Math.random() * 5,
                        repeat: Infinity,
                        delay: item.delay,
                        ease: "easeInOut",
                    }}
                >
                    <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 shadow-xl">
                        <item.Icon className="w-8 h-8 md:w-12 md:h-12" />
                    </div>
                </motion.div>
            ))}
        </div>
    );
};

export default FloatingAppIcons;
