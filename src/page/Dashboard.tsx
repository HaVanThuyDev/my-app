import React, { useState } from 'react';
import '../page/style/Dashboard.css';
import { useNavigate } from "react-router-dom";

type SectionType = 'overview' | 'group' | 'tasks' | 'contribution' | 'peer' | 'logs';

const Dashboard: React.FC = () => {
    const [activeSection, setActiveSection] = useState<SectionType>('overview');

    const sectionTitles: Record<SectionType, string> = {
        'overview': 'Báo cáo & Dashboard',
        'group': 'Quản lý nhóm học tập',
        'tasks': 'Quản lý công việc (Task Management)',
        'contribution': 'Module Đánh giá Đóng góp Cá nhân',
        'peer': 'Đánh giá chéo (Peer Evaluation)',
        'logs': 'Nhật ký hoạt động (Activity Log)'
    };
    const navigate = useNavigate();

    const handleSectionChange = (id: SectionType) => {
        setActiveSection(id);
    };

    return (
        <div className="dashboard-container">
            {/* Sidebar Navigation */}
            <nav className="sidebar">
                <div className="sidebar-header">
                    <div className="logo-box">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 20V10" /><path d="M18 20V4" /><path d="M6 20v-4" />
                        </svg>
                    </div>
                    <div className="sidebar-title">EVALUATION<br />SYSTEM</div>
                </div>

                <ul className="nav-list">
                    {(Object.keys(sectionTitles) as SectionType[]).map((key) => (
                        <li className="nav-item" key={key}>
                            <button 
                                className={`nav-link ${activeSection === key ? 'active' : ''}`} 
                                onClick={() => handleSectionChange(key)}
                            >
                                {key === 'overview' && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>}
                                {key === 'group' && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>}
                                {key === 'tasks' && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect></svg>}
                                {key === 'contribution' && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>}
                                {key === 'peer' && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><polyline points="16 11 18 13 22 9"></polyline></svg>}
                                {key === 'logs' && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>}
                                {sectionTitles[key].split(' (')[0]}
                            </button>
                        </li>
                    ))}
                </ul>

                <div style={{ padding: '24px', borderTop: '1px solid #f3f4f6' }}>
  <button
    className="nav-link"
    style={{ color: 'var(--danger)' }}
    onClick={() => {
      const isConfirm = window.confirm(
        "Bạn có chắc chắn muốn đăng xuất không?"
      );

      if (isConfirm) {
        localStorage.removeItem("auth"); 
        navigate("/");                  
      }
    }}
  >
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
      <polyline points="16 17 21 12 16 7"></polyline>
      <line x1="21" y1="12" x2="9" y2="12"></line>
    </svg>
    Đăng xuất
  </button>
</div>

            </nav>
            <main className="main-content">
                <header className="top-bar">
                    <div>
                        <h2 id="section-title">{sectionTitles[activeSection]}</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Chào mừng, Nguyễn Văn A (Nhóm trưởng Nhóm 05)</p>
                    </div>
                    <div className="user-profile">
                        <div style={{ textAlign: 'right' }}>
                            <div style={{ fontWeight: 600, fontSize: '14px' }}>Nguyễn Văn A</div>
                            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Mã SV: 21000123</div>
                        </div>
                        <div className="avatar">
                            <img src="https://scontent.fhan18-1.fna.fbcdn.net/v/t39.30808-6/596498577_1606898467331384_4553048735754683367_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=qXYT-6OQ9YMQ7kNvwE2vshf&_nc_oc=AdnIWyjCXVO1J3Kf366__Mi4ZoybpBTytvB91A1xbQ49vXXM3t-9hwM3E4tlsZ-qRtI&_nc_zt=23&_nc_ht=scontent.fhan18-1.fna&_nc_gid=wcs_E78BHVsW9p7mLeXTfQ&oh=00_Afob0KF56veb0LNvSaAW9iOsrLRgxpSPAptiNKBYgcMLgA&oe=695FDF55" alt="Avatar" />
                        </div>
                    </div>
                </header>
                <div className={`section ${activeSection === 'overview' ? 'active' : ''}`}>
                    <div className="stats-grid">
                        <div className="card">
                            <div className="card-title">Tiến độ nhóm</div>
                            <div className="card-value">75%</div>
                            <div style={{ width: '100%', background: '#eee', height: '8px', borderRadius: '4px', marginTop: '10px' }}>
                                <div style={{ width: '75%', background: 'var(--success)', height: '100%', borderRadius: '4px' }}></div>
                            </div>
                        </div>
                        <div className="card">
                            <div className="card-title">Tasks hoàn thành</div>
                            <div className="card-value">12 / 16</div>
                            <p style={{ fontSize: '12px', color: 'var(--success)', marginTop: '5px' }}>+2 hoàn thành hôm nay</p>
                        </div>
                        <div className="card">
                            <div className="card-title">Điểm đóng góp TB</div>
                            <div className="card-value">8.5 / 10</div>
                            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '5px' }}>Xếp hạng: Xuất sắc</p>
                        </div>
                    </div>

                    <div className="card" style={{ marginBottom: '32px' }}>
                        <h3 style={{ marginBottom: '20px' }}>Biểu đồ đóng góp giữa các thành viên</h3>
                        <div style={{ height: '200px', display: 'flex', alignItems: 'flex-end', gap: '30px', paddingBottom: '20px' }}>
                            <div style={{ flex: 1, background: 'var(--primary)', height: '90%', borderRadius: '4px 4px 0 0', position: 'relative' }}>
                                <span style={{ position: 'absolute', bottom: '-25px', left: '50%', transform: 'translateX(-50%)', fontSize: '12px' }}>Bạn</span>
                            </div>
                            <div style={{ flex: 1, background: '#94a3b8', height: '70%', borderRadius: '4px 4px 0 0', position: 'relative' }}>
                                <span style={{ position: 'absolute', bottom: '-25px', left: '50%', transform: 'translateX(-50%)', fontSize: '12px' }}>Thành viên B</span>
                            </div>
                            <div style={{ flex: 1, background: '#94a3b8', height: '85%', borderRadius: '4px 4px 0 0', position: 'relative' }}>
                                <span style={{ position: 'absolute', bottom: '-25px', left: '50%', transform: 'translateX(-50%)', fontSize: '12px' }}>Thành viên C</span>
                            </div>
                            <div style={{ flex: 1, background: '#94a3b8', height: '60%', borderRadius: '4px 4px 0 0', position: 'relative' }}>
                                <span style={{ position: 'absolute', bottom: '-25px', left: '50%', transform: 'translateX(-50%)', fontSize: '12px' }}>Thành viên D</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className={`section ${activeSection === 'group' ? 'active' : ''}`}>
                    <div className="action-bar">
                        <h3>Danh sách thành viên nhóm</h3>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button className="btn btn-outline" onClick={() => alert('Tính năng Tạo nhóm')}>Tạo nhóm mới</button>
                            <button className="btn btn-primary" onClick={() => alert('Tính năng Thêm thành viên')}>+ Thêm thành viên</button>
                        </div>
                    </div>
                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>Họ và Tên</th>
                                    <th>Mã Sinh Viên</th>
                                    <th>Vai Trò</th>
                                    <th>Trạng thái</th>
                                    <th>Thao tác</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Nguyễn Văn A</td>
                                    <td>21000123</td>
                                    <td><span className="badge badge-primary">Nhóm trưởng</span></td>
                                    <td><span style={{ color: 'var(--success)' }}>● Đang online</span></td>
                                    <td><button className="btn-outline" style={{ padding: '4px 8px', fontSize: '12px' }}>Sửa vai trò</button></td>
                                </tr>
                                <tr>
                                    <td>Trần Thị B</td>
                                    <td>21000456</td>
                                    <td><span className="badge badge-warning">Thư ký</span></td>
                                    <td><span style={{ color: 'var(--text-muted)' }}>○ Ngoại tuyến</span></td>
                                    <td><button className="btn-outline" style={{ padding: '4px 8px', fontSize: '12px' }}>Sửa vai trò</button></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className={`section ${activeSection === 'tasks' ? 'active' : ''}`}>
                    <div className="action-bar">
                        <h3>Bảng công việc nhóm</h3>
                        <button className="btn btn-primary" onClick={() => alert('Tạo Task mới')}>Tạo Task mới</button>
                    </div>
                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>Tên công việc</th>
                                    <th>Người thực hiện</th>
                                    <th>Hạn chót</th>
                                    <th>Trạng thái</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Viết báo cáo chương 1</td>
                                    <td>Trần Thị B</td>
                                    <td>15/10/2023</td>
                                    <td><span className="badge badge-success">Đã hoàn thành</span></td>
                                </tr>
                                <tr>
                                    <td>Thiết kế Database</td>
                                    <td>Bạn (Nguyễn Văn A)</td>
                                    <td>20/10/2023</td>
                                    <td><span className="badge badge-warning">Đang thực hiện</span></td>
                                </tr>
                                <tr>
                                    <td>Kiểm thử Unit Test</td>
                                    <td>Lê Văn C</td>
                                    <td>25/10/2023</td>
                                    <td><span className="badge badge-primary">Chưa bắt đầu</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className={`section ${activeSection === 'contribution' ? 'active' : ''}`}>
                    <div className="card" style={{ textAlign: 'center', borderBottom: '4px solid var(--primary)' }}>
                        <h3>Điểm số đóng góp của bạn</h3>
                        <div className="contribution-radial">
                            <div className="chart-placeholder">8.5</div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', textAlign: 'left', marginTop: '20px' }}>
                            <div className="card">
                                <small>Chất lượng công việc</small>
                                <div style={{ fontWeight: 700 }}>9.0/10</div>
                            </div>
                            <div className="card">
                                <small>Đúng tiến độ</small>
                                <div style={{ fontWeight: 700 }}>8.0/10</div>
                            </div>
                            <div className="card">
                                <small>Tương tác nhóm</small>
                                <div style={{ fontWeight: 700 }}>8.5/10</div>
                            </div>
                        </div>
                        <p style={{ marginTop: '24px', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                            "Bạn đang hoàn thành tốt vai trò nhóm trưởng, cần thúc đẩy thành viên C nhanh hơn."
                        </p>
                    </div>
                </div>
                <div className={`section ${activeSection === 'peer' ? 'active' : ''}`}>
                    <h3>Đánh giá thành viên trong nhóm</h3>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>Vui lòng đánh giá khách quan dựa trên đóng góp thực tế.</p>
                    <div className="card">
                        <div style={{ borderBottom: '1px solid #eee', paddingBottom: '15px', marginBottom: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <strong>Trần Thị B</strong> (Thư ký)
                            </div>
                            <div style={{ color: 'var(--warning)' }}>★★★★☆</div>
                        </div>
                        <textarea style={{ width: '100%', border: '1px solid #e5e7eb', borderRadius: '8px', padding: '12px', marginBottom: '15px' }} placeholder="Nhập nhận xét chi tiết..."></textarea>
                        <button className="btn btn-primary">Gửi đánh giá</button>
                    </div>
                </div>
                <div className={`section ${activeSection === 'logs' ? 'active' : ''}`}>
                    <h3>Nhật ký hoạt động hệ thống</h3>
                    <div className="card" style={{ marginTop: '20px' }}>
                        <div className="log-item">
                            <div className="log-time">14:20 - Hôm nay</div>
                            <div className="log-content"><strong>Bạn</strong> đã cập nhật trạng thái Task "Thiết kế Database" thành Đang thực hiện.</div>
                        </div>
                        <div className="log-item">
                            <div className="log-time">09:15 - Hôm nay</div>
                            <div className="log-content"><strong>Trần Thị B</strong> đã tải lên tệp "Bao_cao_C1.docx".</div>
                        </div>
                        <div className="log-item">
                            <div className="log-time">16:40 - Hôm qua</div>
                            <div className="log-content"><strong>Hệ thống</strong> tự động gửi nhắc nhở Deadline cho thành viên Lê Văn C.</div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;