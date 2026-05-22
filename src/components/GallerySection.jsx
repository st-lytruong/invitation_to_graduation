import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Images, ImagePlus } from 'lucide-react';

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    show: (i) => ({
        opacity: 1,
        scale: 1,
        transition: { duration: 0.4, delay: i * 0.08, ease: 'easeOut' },
    }),
};

const galleryItems = [
    { label: '📸 Ảnh kỷ yếu', large: true },
    { label: '🎓 Lễ nhận bằng' },
    { label: '👨‍💻 Đồ án tốt nghiệp' },
    { label: '🏆 Thành tích nổi bật' },
    { label: '🤝 Hoạt động ngoại khoá' },
    { label: '🌟 Kỷ niệm đáng nhớ' },
];

export default function GallerySection() {
    const [ref, inView] = useInView(0.15);

    return (
        <section id="gallery" className="section gallery-section">
            <div className="section-inner">
                <motion.div
                    ref={ref}
                    initial="hidden"
                    animate={inView ? 'show' : 'hidden'}
                    variants={{ show: { transition: { staggerChildren: 0.1 } } }}
                >
                    <motion.div variants={fadeUp}>
                        <span className="section-tag">
                            <Images size={12} />
                            Khoảnh khắc
                        </span>
                    </motion.div>

                    <motion.h2 variants={fadeUp} className="section-title">
                        Bộ Sưu Tập <span>Kỷ Niệm</span>
                    </motion.h2>

                    <motion.p variants={fadeUp} className="section-desc">
                        Những khoảnh khắc đáng nhớ trong suốt 4 năm học tập tại VKU.
                        Hình ảnh sẽ được cập nhật sau khi có ảnh kỷ yếu chính thức.
                    </motion.p>

                    <div className="gallery-grid">
                        {galleryItems.map((item, i) => (
                            <motion.div
                                key={i}
                                className={`gallery-item ${item.large ? 'large' : ''}`}
                                variants={itemVariants}
                                custom={i}
                            >
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                                    <ImagePlus size={24} style={{ opacity: 0.5 }} />
                                    <span>{item.label}</span>
                                    <span style={{ fontSize: '0.7rem', opacity: 0.6 }}>Sẽ cập nhật</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
