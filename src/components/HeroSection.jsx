import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, ChevronDown, User } from 'lucide-react';

// Particle animation on canvas
function ParticleCanvas() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let animId;

        const resize = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        const particles = Array.from({ length: 60 }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 2 + 0.5,
            dx: (Math.random() - 0.5) * 0.4,
            dy: (Math.random() - 0.5) * 0.4,
            alpha: Math.random() * 0.5 + 0.1,
        }));

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(240, 165, 0, ${p.alpha})`;
                ctx.fill();
                p.x += p.dx;
                p.y += p.dy;
                if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
                if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
            });
            animId = requestAnimationFrame(draw);
        };
        draw();

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener('resize', resize);
        };
    }, []);

    return <canvas ref={canvasRef} id="particles-canvas" />;
}

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, delay: i * 0.12, ease: 'easeOut' },
    }),
};

export default function HeroSection() {
    return (
        <section id="hero" className="hero">
            <ParticleCanvas />

            {/* School badge */}
            <motion.div
                className="hero-badge"
                variants={fadeUp}
                initial="hidden"
                animate="show"
                custom={0}
            >
                <GraduationCap size={14} />
                VKU · Đại học Đà Nẵng
            </motion.div>

            {/* School logo */}
            <motion.div
                className="hero-school-logo"
                variants={fadeUp}
                initial="hidden"
                animate="show"
                custom={1}
            >
                <div className="logo-circle">VKU</div>
                <div className="logo-text">
                    <div className="school-name-vn">
                        Trường Đại học Công nghệ Thông tin<br />và Truyền thông Việt – Hàn
                    </div>
                    <div className="school-name-en">Vietnam – Korea University of ICT</div>
                </div>
            </motion.div>

            {/* Title */}
            <motion.p
                className="hero-title-sub"
                variants={fadeUp}
                initial="hidden"
                animate="show"
                custom={2}
            >
                Trân trọng kính mời
            </motion.p>

            <motion.h1
                className="hero-title-main"
                variants={fadeUp}
                initial="hidden"
                animate="show"
                custom={3}
            >
                Lễ <span>Tốt Nghiệp</span>
            </motion.h1>

            <motion.p
                className="hero-title-year"
                variants={fadeUp}
                initial="hidden"
                animate="show"
                custom={4}
            >
                Khoá 2021 – 2025
            </motion.p>

            <div className="hero-divider" />

            {/* Photo */}
            <motion.div
                className="hero-photo-wrapper"
                variants={fadeUp}
                initial="hidden"
                animate="show"
                custom={5}
            >
                <div className="hero-photo-ring">
                    <div className="hero-photo-inner">
                        <div className="hero-photo-placeholder">
                            <User size={48} />
                            <span>Ảnh cá nhân<br />sẽ cập nhật sau</span>
                        </div>
                    </div>
                </div>
                <div className="hero-photo-badge">🎓</div>
            </motion.div>

            {/* Name & info */}
            <motion.h2
                className="hero-name"
                variants={fadeUp}
                initial="hidden"
                animate="show"
                custom={6}
            >
                [Họ và Tên]
            </motion.h2>

            <motion.p
                className="hero-major"
                variants={fadeUp}
                initial="hidden"
                animate="show"
                custom={7}
            >
                Ngành Công nghệ Thông tin
            </motion.p>

            <motion.p
                className="hero-student-id"
                variants={fadeUp}
                initial="hidden"
                animate="show"
                custom={8}
            >
                MSSV: [Mã số sinh viên]
            </motion.p>

            {/* CTA */}
            <motion.div
                className="hero-cta"
                variants={fadeUp}
                initial="hidden"
                animate="show"
                custom={9}
            >
                <button
                    className="btn-primary"
                    onClick={() => document.getElementById('rsvp')?.scrollIntoView({ behavior: 'smooth' })}
                >
                    <GraduationCap size={18} />
                    Xác nhận tham dự
                </button>
                <button
                    className="btn-secondary"
                    onClick={() => document.getElementById('invitation')?.scrollIntoView({ behavior: 'smooth' })}
                >
                    Xem thư mời
                </button>
            </motion.div>

            {/* Scroll hint */}
            <div className="hero-scroll-hint">
                <span>Cuộn xuống</span>
                <ChevronDown size={16} />
            </div>
        </section>
    );
}
