import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { BookOpen, Code2, Trophy, Rocket, Heart, GraduationCap } from 'lucide-react';

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    show: (i) => ({
        opacity: 1,
        x: 0,
        transition: { duration: 0.5, delay: i * 0.12, ease: 'easeOut' },
    }),
};

const milestones = [
    {
        icon: <BookOpen size={22} />,
        year: 'Năm 1 · 2021',
        title: 'Bước chân vào VKU',
        desc: 'Bắt đầu hành trình tại Trường Đại học Công nghệ Thông tin và Truyền thông Việt – Hàn. Làm quen với môi trường học tập hiện đại, tiếp cận công nghệ và kết bạn với những người đồng hành.',
    },
    {
        icon: <Code2 size={22} />,
        year: 'Năm 2 · 2022',
        title: 'Nền tảng kỹ thuật vững chắc',
        desc: 'Đào sâu vào các môn chuyên ngành CNTT: lập trình, cơ sở dữ liệu, mạng máy tính. Tham gia các dự án nhóm đầu tiên và khám phá đam mê với công nghệ.',
    },
    {
        icon: <Trophy size={22} />,
        year: 'Năm 3 · 2023',
        title: 'Thực chiến & Thành tích',
        desc: 'Tham gia các cuộc thi lập trình, hackathon và dự án thực tế. Trải nghiệm thực tập tại doanh nghiệp, áp dụng kiến thức vào công việc thực tiễn.',
    },
    {
        icon: <Rocket size={22} />,
        year: 'Năm 4 · 2024–2025',
        title: 'Đồ án tốt nghiệp & Hoàn thiện',
        desc: 'Hoàn thành đồ án tốt nghiệp với đề tài nghiên cứu chuyên sâu. Tổng kết 4 năm học tập, chuẩn bị hành trang bước vào thị trường lao động.',
    },
    {
        icon: <GraduationCap size={22} />,
        year: '2025',
        title: 'Tốt nghiệp — Chương mới bắt đầu',
        desc: 'Nhận bằng Kỹ sư Công nghệ Thông tin. Kết thúc một chương, mở ra vô vàn cơ hội phía trước. Cảm ơn VKU đã trao cho tôi nền tảng vững chắc!',
    },
];

export default function JourneySection() {
    const [ref, inView] = useInView(0.1);

    return (
        <section id="journey" className="section journey-section">
            <div className="section-inner">
                <motion.div
                    ref={ref}
                    initial="hidden"
                    animate={inView ? 'show' : 'hidden'}
                    variants={{ show: { transition: { staggerChildren: 0.12 } } }}
                >
                    <motion.div variants={fadeUp}>
                        <span className="section-tag">
                            <Heart size={12} />
                            Hành trình
                        </span>
                    </motion.div>

                    <motion.h2 variants={fadeUp} className="section-title">
                        4 Năm <span>Đáng Nhớ</span>
                    </motion.h2>

                    <motion.p variants={fadeUp} className="section-desc">
                        Nhìn lại hành trình 4 năm tại VKU — từ tân sinh viên bỡ ngỡ đến kỹ sư CNTT
                        sẵn sàng chinh phục thế giới công nghệ.
                    </motion.p>

                    <div className="timeline" style={{ marginTop: '3rem' }}>
                        {milestones.map((item, i) => (
                            <motion.div
                                key={i}
                                className="timeline-item"
                                variants={itemVariants}
                                custom={i}
                            >
                                <div className="timeline-dot">{item.icon}</div>
                                <div className="timeline-content">
                                    <div className="timeline-year">{item.year}</div>
                                    <div className="timeline-title">{item.title}</div>
                                    <div className="timeline-desc">{item.desc}</div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
