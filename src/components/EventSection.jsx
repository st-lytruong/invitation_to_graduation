import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Calendar, Clock, MapPin, Users, CalendarClock } from 'lucide-react';

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: (i) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, delay: i * 0.1, ease: 'easeOut' },
    }),
};

const eventCards = [
    {
        icon: <Calendar size={28} />,
        label: 'Ngày tổ chức',
        value: 'Đang cập nhật',
        sub: 'Sẽ thông báo sớm',
        pending: true,
    },
    {
        icon: <Clock size={28} />,
        label: 'Thời gian',
        value: 'Đang cập nhật',
        sub: 'Buổi sáng / chiều',
        pending: true,
    },
    {
        icon: <MapPin size={28} />,
        label: 'Địa điểm',
        value: 'Đang cập nhật',
        sub: 'TP. Đà Nẵng',
        pending: true,
    },
    {
        icon: <Users size={28} />,
        label: 'Đối tượng',
        value: 'Gia đình & Bạn bè',
        sub: 'Người thân yêu quý',
        pending: false,
    },
];

export default function EventSection() {
    const [ref, inView] = useInView(0.15);

    return (
        <section id="event" className="section event-section">
            <div className="section-inner">
                <motion.div
                    ref={ref}
                    initial="hidden"
                    animate={inView ? 'show' : 'hidden'}
                    variants={{ show: { transition: { staggerChildren: 0.12 } } }}
                >
                    <motion.div variants={fadeUp}>
                        <span className="section-tag">
                            <CalendarClock size={12} />
                            Thông tin sự kiện
                        </span>
                    </motion.div>

                    <motion.h2 variants={fadeUp} className="section-title">
                        Chi Tiết <span>Buổi Lễ</span>
                    </motion.h2>

                    <motion.p variants={fadeUp} className="section-desc">
                        Thông tin về thời gian và địa điểm sẽ được cập nhật ngay khi có lịch chính thức
                        từ nhà trường. Hãy xác nhận tham dự để nhận thông báo sớm nhất!
                    </motion.p>

                    <div className="event-grid">
                        {eventCards.map((card, i) => (
                            <motion.div
                                key={i}
                                className="event-card"
                                variants={cardVariants}
                                custom={i}
                            >
                                <div className="event-card-icon">{card.icon}</div>
                                <div className="event-card-label">{card.label}</div>
                                <div className={`event-card-value ${card.pending ? 'pending' : ''}`}>
                                    {card.pending ? '⏳ ' + card.value : card.value}
                                </div>
                                <div className="event-card-sub">{card.sub}</div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Map placeholder */}
                    <motion.div
                        variants={fadeUp}
                        style={{
                            marginTop: '2rem',
                            borderRadius: '20px',
                            overflow: 'hidden',
                            border: '2px dashed rgba(0,48,135,0.2)',
                            background: 'linear-gradient(135deg, #e8f0fe, #f0f4ff)',
                            padding: '3rem 2rem',
                            textAlign: 'center',
                        }}
                    >
                        <MapPin size={40} style={{ color: 'var(--vku-blue)', opacity: 0.4, marginBottom: '1rem' }} />
                        <p style={{ color: 'var(--vku-blue)', fontWeight: 600, fontSize: '1rem' }}>
                            Bản đồ địa điểm sẽ được cập nhật
                        </p>
                        <p style={{ color: 'var(--gray-600)', fontSize: '0.85rem', marginTop: '0.4rem' }}>
                            Trường Đại học Công nghệ Thông tin và Truyền thông Việt – Hàn, Đà Nẵng
                        </p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
