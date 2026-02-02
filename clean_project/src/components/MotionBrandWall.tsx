import { motion } from "framer-motion";
import {
    Building2,
    GraduationCap,
    Globe2,
    Code2,
    Briefcase,
    Plane,
    FileCheck,
    Award,
    ShieldCheck,
    Users
} from "lucide-react";

const brands = [
    { name: "Top Universities", icon: GraduationCap },
    { name: "Global Tech Giants", icon: Code2 },
    { name: "Fortune 500", icon: Building2 },
    { name: "Immigration Authorities", icon: Plane },
    { name: "Certifying Bodies", icon: FileCheck },
    { name: "Educational Boards", icon: Globe2 },
    { name: "Business Councils", icon: Briefcase },
    { name: "Excellence Awards", icon: Award },
    { name: "Verified Partners", icon: ShieldCheck },
    { name: "Alumni Networks", icon: Users },
];

const MotionBrandWall = () => {
    return (
        <section className="py-24 bg-black overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black z-10 pointer-events-none" />

            <div className="container mx-auto px-4 mb-12 text-center relative z-20">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60"
                >
                    Integrated with 500+ Global Platforms
                </motion.h2>
                <p className="mt-4 text-gray-400 text-lg">
                    Connecting you with the world's best institutions and organizations
                </p>
            </div>

            <div className="relative flex overflow-x-hidden group">
                <motion.div
                    className="flex space-x-12 whitespace-nowrap py-12"
                    animate={{
                        x: [0, -1035],
                    }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 20,
                            ease: "linear",
                        },
                    }}
                >
                    {[...brands, ...brands, ...brands].map((brand, index) => {
                        const Icon = brand.icon;
                        return (
                            <div
                                key={index}
                                className="inline-flex items-center space-x-3 bg-white/5 backdrop-blur-sm border border-white/10 px-8 py-4 rounded-full hover:bg-white/10 transition-colors"
                            >
                                <Icon className="w-6 h-6 text-visa-orange" />
                                <span className="text-xl font-semibold text-gray-200">
                                    {brand.name}
                                </span>
                            </div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
};

export default MotionBrandWall;
