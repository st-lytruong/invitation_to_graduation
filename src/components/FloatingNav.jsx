import { useState, useEffect } from 'react';

const navItems = [
    { id: 'hero', label: 'Trang chủ' },
    { id: 'invitation', label: 'Thư mời' },
    { id: 'event', label: 'Sự kiện' },
    { id: 'journey', label: 'Hành trình' },
    { id: 'rsvp', label: 'Xác nhận' },
];

export default function FloatingNav() {
    const [active, setActive] = useState('hero');
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setVisible(window.scrollY > 80);

            const sections = navItems.map(item => document.getElementById(item.id));
            const scrollPos = window.scrollY + 120;

            for (let i = sections.length - 1; i >= 0; i--) {
                if (sections[i] && sections[i].offsetTop <= scrollPos) {
                    setActive(navItems[i].id);
                    break;
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollTo = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    if (!visible) return null;

    return (
        <nav className="floating-nav">
            {navItems.map(item => (
                <button
                    key={item.id}
                    className={`nav-item ${active === item.id ? 'active' : ''}`}
                    onClick={() => scrollTo(item.id)}
                >
                    {item.label}
                </button>
            ))}
        </nav>
    );
}
