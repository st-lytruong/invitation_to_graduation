import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';

export default function Footer() {
    const [ref, inView] = useInView(0.2);

    return (
        <footer className="footer">
            <motion.div
                ref={ref}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6 }}
            >
                <div className="footer-logo">
                    <div className="footer-logo-circle">VKU</div>
                    <div className="footer-school">
                        <strong>Vietnam – Korea University of ICT</strong>
                        <br />
                        Trường Đại học Công nghệ Thông tin và Truyền thông Việt – Hàn
                        <br />
                        Đại học Đà Nẵng
                    </div>
                </div>

                <div className="footer-divider" />

                <p className="footer-quote">
                    "Giáo dục là vũ khí mạnh nhất mà bạn có thể dùng để thay đổi thế giới."
                </p>

                <p style={{ color: 'var(--vku-gold-light)', fontSize: '0.85rem', marginBottom: '0.5rem', fontWeight: 500 }}>
                    🎓 [Họ và Tên] · Kỹ sư Công nghệ Thông tin · Khoá 2021–2025
                </p>

                <div className="footer-copy">
                    © 2025 · Thiết kế với ❤️ · VKU Graduation Invitation
                </div>
            </motion.div>
        </footer>
    );
}
