import { useNavigate } from 'react-router-dom'
import { UserOutlined, LogoutOutlined, ShoppingCartOutlined } from '@ant-design/icons'
import useStore from '../store'

export default function ProfilePage() {
  const navigate = useNavigate()
  const userInfo = useStore(s => s.userInfo)
  const logout = useStore(s => s.logout)

  const handleLogout = () => {
    logout()
    navigate('/auth', { replace: true })
  }

  return (
    <div style={{ padding: '56px 0 56px' }}>
      {/* 顶部导航 */}
      <div style={{
        position: 'fixed', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: '100%', maxWidth: 480, height: 56, zIndex: 99,
        background: '#fff', display: 'flex', alignItems: 'center',
        justifyContent: 'center', fontSize: 17, fontWeight: 700,
        borderBottom: '1px solid #f0f0f0'
      }}>个人中心</div>

      {/* 用户信息卡片 */}
      <div style={{
        margin: '16px', padding: '24px 20px', borderRadius: 16,
        background: 'linear-gradient(135deg, #667eea, #764ba2)',
        display: 'flex', alignItems: 'center', gap: 16
      }}>
        <div style={{
          width: 56, height: 56, borderRadius: '50%',
          background: 'rgba(255,255,255,0.2)', flexShrink: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 24, color: '#fff'
        }}>
          <UserOutlined />
        </div>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#fff' }}>
            {userInfo?.username || '用户'}
          </div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', marginTop: 4 }}>
            {userInfo?.role === 'merchant' ? '商家账号' : '普通用户'}
          </div>
        </div>
      </div>

      {/* 功能列表 */}
      <div style={{ padding: '0 16px' }}>
        {[
          { icon: <ShoppingCartOutlined />, label: '我的订单', onClick: () => navigate('/orders') },
          { icon: <LogoutOutlined />, label: '退出登录', onClick: handleLogout, danger: true }
        ].map((item, i) => (
          <div key={i} onClick={item.onClick}
            style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '16px 16px', background: '#fff', borderRadius: 12,
              marginBottom: 8, cursor: 'pointer'
            }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: item.danger ? '#fff2f0' : '#f0f5ff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: item.danger ? '#ff4d4f' : '#667eea', fontSize: 18
            }}>
              {item.icon}
            </div>
            <div style={{ flex: 1, fontSize: 14, fontWeight: 500,
              color: item.danger ? '#ff4d4f' : '#333' }}>{item.label}</div>
            <div style={{ color: '#ccc', fontSize: 14 }}>›</div>
          </div>
        ))}
      </div>
    </div>
  )
}
