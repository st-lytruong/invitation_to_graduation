import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Mail, Sparkles } from 'lucide-react';

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

export default function InvitationSection() {
    const [ref, inView] = useInView(0.2);

    return (
        <section id="invitation" className="section invitation-section">
            <div className="section-inner">
                <motion.div
                    ref={ref}
                    initial="hidden"
                    animate={inView ? 'show' : 'hidden'}
                    variants={{ show: { transition: { staggerChildren: 0.15 } } }}
                >
                    <motion.div variants={fadeUp} style={{ textAlign: 'center' }}>
                        <span className="section-tag">
                            <Mail size={12} />
                            Thư mời
                        </span>
                    </motion.div>

                    <motion.h2 variants={fadeUp} className="section-title" style={{ textAlign: 'center' }}>
                        Lời <span>Kính Mời</span>
                    </motion.h2>

                    <motion.div variants={fadeUp} className="invitation-card">
                        <div className="invitation-card-header">
                            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🎓</div>
                            <h3>Thư Mời Tham Dự Lễ Tốt Nghiệp</h3>
                            <p>Vietnam – Korea University of Information and Communication Technology</p>
                        </div>

                        <div className="invitation-card-body">
                            <p className="invitation-text">
                                Kính gửi: <strong>Quý vị, gia đình và bạn bè thân mến,</strong>
                            </p>

                            <p className="invitation-text">
                                Với niềm vui và sự trân trọng sâu sắc, tôi — <strong>[Họ và Tên]</strong>,
                                sinh viên ngành <em>Công nghệ Thông tin</em> khoá 2021–2025 tại{' '}
                                <strong>Trường Đại học Công nghệ Thông tin và Truyền thông Việt – Hàn (VKU)</strong>,
                                trân trọng kính mời Quý vị đến tham dự buổi lễ tốt nghiệp của tôi.
                            </p>

                            <p className="invitation-text">
                                Đây là dấu mốc quan trọng sau <strong>4 năm học tập, rèn luyện và trưởng thành</strong>{' '}
                                tại ngôi trường mang đậm tinh thần hợp tác Việt – Hàn. Sự hiện diện của Quý vị
                                sẽ là nguồn động lực và niềm hạnh phúc lớn lao đối với tôi trong ngày trọng đại này.
                            </p>

                            <p className="invitation-text">
                                Thông tin chi tiết về thời gian và địa điểm sẽ được cập nhật sớm nhất.
                                Kính mong Quý vị dành thời gian xác nhận tham dự để tôi có thể chuẩn bị chu đáo nhất.
                            </p>

                            <div style={{
                                textAlign: 'center',
                                padding: '1.5rem',
                                background: 'linear-gradient(135deg, rgba(0,48,135,0.05), rgba(0,82,204,0.08))',
                                borderRadius: '16px',
                                marginTop: '1.5rem',
                                border: '1px solid rgba(0,48,135,0.1)'
                            }}>
                                <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>🙏</div>
                                <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: '1.05rem', color: 'var(--vku-blue-dark)', lineHeight: 1.7 }}>
                                    "Cảm ơn Quý vị đã đồng hành cùng tôi trên hành trình này.
                                    Sự hiện diện của Quý vị là món quà ý nghĩa nhất."
                                </p>
                                <p style={{ marginTop: '1rem', fontWeight: 700, color: 'var(--vku-blue)', fontSize: '0.9rem' }}>
                                    — [Họ và Tên]
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
