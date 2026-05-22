import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Send, CheckCircle, Heart } from 'lucide-react';

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function RSVPSection() {
    const [ref, inView] = useInView(0.15);
    const [form, setForm] = useState({
        name: '',
        phone: '',
        email: '',
        relation: '',
        attendance: '',
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name || !form.attendance) return;
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setSubmitted(true);
        }, 1200);
    };

    return (
        <section id="rsvp" className="section rsvp-section">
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
                            Xác nhận tham dự
                        </span>
                    </motion.div>

                    <motion.h2 variants={fadeUp} className="section-title">
                        Bạn Có <span>Tham Dự</span> Không?
                    </motion.h2>

                    <motion.p variants={fadeUp} className="section-desc">
                        Hãy xác nhận để tôi biết bạn sẽ đến và chuẩn bị đón tiếp chu đáo nhất.
                        Thông tin sẽ được giữ bí mật và chỉ dùng cho mục đích tổ chức.
                    </motion.p>

                    <motion.div variants={fadeUp}>
                        <AnimatePresence mode="wait">
                            {!submitted ? (
                                <motion.form
                                    key="form"
                                    className="rsvp-form"
                                    onSubmit={handleSubmit}
                                    initial={{ opacity: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                >
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>Họ và tên *</label>
                                            <input
                                                type="text"
                                                name="name"
                                                placeholder="Nguyễn Văn A"
                                                value={form.name}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Số điện thoại</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                placeholder="0901 234 567"
                                                value={form.phone}
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>Email</label>
                                            <input
                                                type="email"
                                                name="email"
                                                placeholder="example@email.com"
                                                value={form.email}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Mối quan hệ</label>
                                            <select name="relation" value={form.relation} onChange={handleChange}>
                                                <option value="">-- Chọn --</option>
                                                <option value="family">Gia đình</option>
                                                <option value="friend">Bạn bè</option>
                                                <option value="colleague">Đồng nghiệp</option>
                                                <option value="teacher">Thầy / Cô</option>
                                                <option value="other">Khác</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label>Xác nhận tham dự *</label>
                                        <select name="attendance" value={form.attendance} onChange={handleChange} required>
                                            <option value="">-- Chọn --</option>
                                            <option value="yes">✅ Tôi sẽ tham dự</option>
                                            <option value="maybe">🤔 Có thể tham dự</option>
                                            <option value="no">❌ Tôi không thể tham dự</option>
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label>Lời chúc / Nhắn gửi</label>
                                        <textarea
                                            name="message"
                                            placeholder="Gửi lời chúc mừng hoặc nhắn gửi điều gì đó ý nghĩa..."
                                            value={form.message}
                                            onChange={handleChange}
                                        />
                                    </div>

                                    <button type="submit" className="form-submit" disabled={loading}>
                                        {loading ? (
                                            <>
                                                <span style={{ animation: 'spin 1s linear infinite', display: 'inline-block' }}>⏳</span>
                                                Đang gửi...
                                            </>
                                        ) : (
                                            <>
                                                <Send size={18} />
                                                Gửi xác nhận
                                            </>
                                        )}
                                    </button>
                                </motion.form>
                            ) : (
                                <motion.div
                                    key="success"
                                    className="rsvp-form"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    style={{ textAlign: 'center', padding: '3rem 2rem' }}
                                >
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                                    >
                                        <CheckCircle size={64} style={{ color: '#4ade80', margin: '0 auto 1.5rem' }} />
                                    </motion.div>
                                    <h3 style={{ color: 'white', fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.8rem' }}>
                                        Cảm ơn bạn rất nhiều! 🎉
                                    </h3>
                                    <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                                        Tôi đã nhận được xác nhận của <strong style={{ color: 'var(--vku-gold-light)' }}>{form.name}</strong>.
                                        Thông tin chi tiết về buổi lễ sẽ được gửi đến bạn sớm nhất!
                                    </p>
                                    <button
                                        className="btn-secondary"
                                        onClick={() => { setSubmitted(false); setForm({ name: '', phone: '', email: '', relation: '', attendance: '', message: '' }); }}
                                        style={{ margin: '0 auto' }}
                                    >
                                        Gửi lại
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
