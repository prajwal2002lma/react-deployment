// import { useState, useEffect } from 'react'

// function Login({ onLogin }) {
//   const [username, setUsername] = useState('')
//   const [password, setPassword] = useState('')
//   const [error, setError] = useState('')
//   const [loading, setLoading] = useState(false)
//   const [shake, setShake] = useState(false)

//   useEffect(() => {
//     const firstInput = document.getElementById('login-username')
//     if (firstInput) firstInput.focus()
//   }, [])

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     setLoading(true)
//     setError('')

//     setTimeout(() => {
//       if (username === 'admin' && password === 'admin123') {
//         onLogin()
//       } else {
//         setError('Invalid username or password')
//         setShake(true)
//         setTimeout(() => setShake(false), 500)
//       }
//       setLoading(false)
//     }, 800)
//   }

//   return (
//     <>
//       <style>{`
//         @keyframes loginShake {
//           0%, 100% { transform: translateX(0); }
//           20%, 60% { transform: translateX(-8px); }
//           40%, 80% { transform: translateX(8px); }
//         }
//         @keyframes loginFadeUp {
//           from { opacity: 0; transform: translateY(30px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//         @keyframes loginFadeIn {
//           from { opacity: 0; }
//           to { opacity: 1; }
//         }
//         @keyframes loginFloat1 {
//           0%, 100% { transform: translate(0, 0) scale(1); }
//           50% { transform: translate(30px, -20px) scale(1.1); }
//         }
//         @keyframes loginFloat2 {
//           0%, 100% { transform: translate(0, 0) scale(1); }
//           50% { transform: translate(-20px, 30px) scale(1.05); }
//         }
//         @keyframes loginSpin {
//           to { transform: rotate(360deg); }
//         }
//         .login-shake { animation: loginShake 0.5s ease-in-out; }
//         .login-fade-up { animation: loginFadeUp 0.7s ease-out forwards; }
//         .login-fade-in { animation: loginFadeIn 0.9s ease-out forwards; }
//         .login-float1 { animation: loginFloat1 8s ease-in-out infinite; }
//         .login-float2 { animation: loginFloat2 10s ease-in-out infinite; }
//         .login-input:focus {
//           border-color: #0d9488 !important;
//           box-shadow: 0 0 0 3px rgba(13, 148, 136, 0.12) !important;
//           outline: none !important;
//         }
//         .login-input::placeholder { color: #a0aec0; }
//         .login-btn:hover:not(:disabled) {
//           transform: translateY(-2px);
//           box-shadow: 0 10px 30px rgba(13, 148, 136, 0.45);
//         }
//         .login-btn:active:not(:disabled) { transform: translateY(0); }
//         .login-spinner {
//           width: 18px; height: 18px;
//           border: 2.5px solid rgba(255,255,255,0.3);
//           border-top-color: #fff;
//           border-radius: 50%;
//           animation: loginSpin 0.6s linear infinite;
//           display: inline-block;
//         }
//         .login-feature-row:hover { transform: translateX(4px); }
//         .login-feature-row { transition: transform 0.2s ease; }
//         @media (max-width: 900px) {
//           .login-left-section { display: none !important; }
//           .login-right-section { flex: 1 !important; padding: 24px !important; }
//           .login-card-box { max-width: 100% !important; }
//         }
//         @media (max-height: 700px) {
//           .login-card-box { padding: 28px 24px !important; }
//         }
//       `}</style>

//       {/* ===== FULL PAGE ===== */}
//       <div style={{
//         position: 'fixed', top: 0, left: 0,
//         width: '100vw', height: '100vh',
//         overflow: 'hidden',
//         fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
//       }}>

//         {/* Gradient Background */}
//         <div style={{
//           position: 'absolute', inset: 0,
//           background: 'linear-gradient(135deg, #064e3b 0%, #065f46 15%, #0d9488 40%, #0891b2 65%, #0369a1 100%)',
//         }} />

//         {/* Subtle Grid Pattern */}
//         <div style={{
//           position: 'absolute', inset: 0,
//           backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.04) 1px, transparent 0)',
//           backgroundSize: '40px 40px',
//         }} />

//         {/* Floating Decorative Circles */}
//         <div className="login-float1" style={{
//           position: 'absolute', top: '-80px', right: '10%',
//           width: '350px', height: '350px', borderRadius: '50%',
//           background: 'radial-gradient(circle, rgba(45,212,191,0.15) 0%, transparent 70%)',
//           filter: 'blur(40px)',
//         }} />
//         <div className="login-float2" style={{
//           position: 'absolute', bottom: '-100px', left: '5%',
//           width: '400px', height: '400px', borderRadius: '50%',
//           background: 'radial-gradient(circle, rgba(2,132,199,0.15) 0%, transparent 70%)',
//           filter: 'blur(50px)',
//         }} />
//         <div style={{
//           position: 'absolute', top: '50%', left: '50%',
//           transform: 'translate(-50%, -50%)',
//           width: '500px', height: '500px', borderRadius: '50%',
//           background: 'radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%)',
//         }} />

//         {/* ===== CONTENT WRAPPER ===== */}
//         <div style={{
//           position: 'relative', zIndex: 1,
//           display: 'flex', width: '100%', height: '100%',
//         }}>

//           {/* ====== LEFT SECTION — Branding ====== */}
//           <div className="login-left-section login-fade-in" style={{
//             flex: '1.1', display: 'flex',
//             alignItems: 'center', justifyContent: 'center',
//             padding: '48px', color: '#fff',
//           }}>
//             <div style={{ maxWidth: '480px' }}>
//               {/* Logo */}
//               <div style={{
//                 width: '72px', height: '72px', borderRadius: '18px',
//                 background: 'rgba(255,255,255,0.1)',
//                 backdropFilter: 'blur(10px)',
//                 border: '1px solid rgba(255,255,255,0.12)',
//                 display: 'flex', alignItems: 'center', justifyContent: 'center',
//                 marginBottom: '24px',
//               }}>
//                 <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2dd4bf" strokeWidth="2.5" strokeLinecap="round">
//                   <path d="M12 2L12 22M2 12L22 12" />
//                   <circle cx="12" cy="12" r="9" strokeDasharray="4 4" />
//                 </svg>
//               </div>

//               <h1 style={{
//                 fontSize: '38px', fontWeight: '800',
//                 margin: '0 0 6px 0', letterSpacing: '-0.5px',
//               }}>Shopindia</h1>

//               <p style={{
//                 fontSize: '12px', fontWeight: '700',
//                 margin: '0 0 28px 0', opacity: 0.6,
//                 textTransform: 'uppercase', letterSpacing: '3px',
//               }}>Admin Panel</p>

//               <div style={{
//                 width: '48px', height: '3px', borderRadius: '2px',
//                 background: '#2dd4bf', marginBottom: '28px',
//               }} />

//               <h2 style={{
//                 fontSize: '26px', fontWeight: '700', lineHeight: '1.35',
//                 margin: '0 0 14px 0',
//               }}>Trusted Online Store for<br />Wellness & Care</h2>

//               <p style={{
//                 fontSize: '14px', lineHeight: '1.7', opacity: 0.7,
//                 margin: '0 0 36px 0',
//               }}>
//                 Quality products, transparent pricing, and fast delivery across India. Manage your store efficiently with our admin dashboard.
//               </p>

//               {/* Feature List */}
//               <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
//                 {[
//                   { text: 'Premium Wellness Products', icon: 'M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4 12 14.01l-3-3' },
//                   { text: 'Transparent & Fair Pricing', icon: 'M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6' },
//                   { text: 'Fast Delivery Across India', icon: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z' },
//                 ].map((item, i) => (
//                   <div key={i} className="login-feature-row" style={{
//                     display: 'flex', alignItems: 'center', gap: '12px',
//                     fontSize: '14px', fontWeight: '500', cursor: 'default',
//                   }}>
//                     <div style={{
//                       width: '34px', height: '34px', borderRadius: '10px',
//                       background: 'rgba(45,212,191,0.12)',
//                       display: 'flex', alignItems: 'center', justifyContent: 'center',
//                       flexShrink: 0,
//                     }}>
//                       <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2dd4bf" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                         <path d={item.icon} />
//                       </svg>
//                     </div>
//                     <span>{item.text}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* ====== RIGHT SECTION — Login Card ====== */}
//           <div className="login-right-section" style={{
//             flex: '0.9', display: 'flex',
//             alignItems: 'center', justifyContent: 'center',
//             padding: '48px',
//           }}>
//             <div className={`login-card-box login-fade-up ${shake ? 'login-shake' : ''}`} style={{
//               width: '100%', maxWidth: '410px',
//               background: '#ffffff',
//               borderRadius: '20px',
//               padding: '40px 36px',
//               boxShadow: '0 25px 60px rgba(0,0,0,0.25), 0 0 0 1px rgba(255,255,255,0.05)',
//             }}>
//               {/* Card Header */}
//               <div style={{ textAlign: 'center', marginBottom: '30px' }}>
//                 <div style={{
//                   width: '56px', height: '56px', borderRadius: '16px',
//                   background: 'linear-gradient(135deg, #ccfbf1, #e0f2fe)',
//                   display: 'flex', alignItems: 'center', justifyContent: 'center',
//                   margin: '0 auto 18px',
//                 }}>
//                   <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#0d9488" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                     <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
//                     <polyline points="10 17 15 12 10 7" />
//                     <line x1="15" y1="12" x2="3" y2="12" />
//                   </svg>
//                 </div>
//                 <h2 style={{
//                   fontSize: '24px', fontWeight: '700',
//                   color: '#1e293b', margin: '0 0 6px 0',
//                 }}>Admin Login</h2>
//                 <p style={{
//                   fontSize: '14px', color: '#64748b', margin: '0',
//                 }}>Sign in to access your dashboard</p>
//               </div>

//               {/* Error Message */}
//               {error && (
//                 <div style={{
//                   display: 'flex', alignItems: 'center', gap: '8px',
//                   padding: '12px 16px', marginBottom: '22px',
//                   background: '#fef2f2', border: '1px solid #fecaca',
//                   borderRadius: '10px', color: '#dc2626', fontSize: '13px',
//                   fontWeight: '500',
//                 }}>
//                   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
//                     <circle cx="12" cy="12" r="10" />
//                     <line x1="12" y1="8" x2="12" y2="12" />
//                     <line x1="12" y1="16" x2="12.01" y2="16" />
//                   </svg>
//                   <span>{error}</span>
//                 </div>
//               )}

//               {/* Form */}
//               <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
//                 {/* Username */}
//                 <div>
//                   <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '6px' }}>
//                     Username
//                   </label>
//                   <div style={{ position: 'relative' }}>
//                     <div style={{
//                       position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)',
//                       pointerEvents: 'none',
//                     }}>
//                       <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round">
//                         <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
//                         <circle cx="12" cy="7" r="4" />
//                       </svg>
//                     </div>
//                     <input
//                       id="login-username"
//                       type="text"
//                       className="login-input"
//                       value={username}
//                       onChange={(e) => setUsername(e.target.value)}
//                       placeholder="Enter username"
//                       autoComplete="username"
//                       required
//                       style={{
//                         width: '100%',
//                         padding: '12px 14px 12px 42px',
//                         border: '2px solid #e2e8f0',
//                         borderRadius: '10px',
//                         fontSize: '14px',
//                         color: '#1e293b',
//                         transition: 'all 0.2s',
//                         boxSizing: 'border-box',
//                         fontFamily: 'inherit',
//                         background: '#f8fafc',
//                       }}
//                     />
//                   </div>
//                 </div>

//                 {/* Password */}
//                 <div>
//                   <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '6px' }}>
//                     Password
//                   </label>
//                   <div style={{ position: 'relative' }}>
//                     <div style={{
//                       position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)',
//                       pointerEvents: 'none',
//                     }}>
//                       <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round">
//                         <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
//                         <path d="M7 11V7a5 5 0 0 1 10 0v4" />
//                       </svg>
//                     </div>
//                     <input
//                       type="password"
//                       className="login-input"
//                       value={password}
//                       onChange={(e) => setPassword(e.target.value)}
//                       placeholder="Enter password"
//                       autoComplete="current-password"
//                       required
//                       style={{
//                         width: '100%',
//                         padding: '12px 14px 12px 42px',
//                         border: '2px solid #e2e8f0',
//                         borderRadius: '10px',
//                         fontSize: '14px',
//                         color: '#1e293b',
//                         transition: 'all 0.2s',
//                         boxSizing: 'border-box',
//                         fontFamily: 'inherit',
//                         background: '#f8fafc',
//                       }}
//                     />
//                   </div>
//                 </div>

//                 {/* Remember Me */}
//                 <div style={{ display: 'flex', alignItems: 'center' }}>
//                   <label style={{
//                     display: 'flex', alignItems: 'center', gap: '8px',
//                     fontSize: '13px', color: '#64748b', cursor: 'pointer',
//                     userSelect: 'none',
//                   }}>
//                     <input type="checkbox" style={{
//                       width: '16px', height: '16px',
//                       accentColor: '#0d9488', cursor: 'pointer',
//                     }} />
//                     <span>Remember me</span>
//                   </label>
//                 </div>

//                 {/* Submit Button */}
//                 <button
//                   type="submit"
//                   className="login-btn"
//                   disabled={loading}
//                   style={{
//                     width: '100%',
//                     padding: '13px',
//                     background: loading
//                       ? 'linear-gradient(135deg, #0d9488, #0891b2)'
//                       : 'linear-gradient(135deg, #0d9488 0%, #0891b2 50%, #0369a1 100%)',
//                     color: '#fff',
//                     border: 'none',
//                     borderRadius: '12px',
//                     fontSize: '15px',
//                     fontWeight: '600',
//                     cursor: loading ? 'not-allowed' : 'pointer',
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     gap: '8px',
//                     transition: 'all 0.3s ease',
//                     fontFamily: 'inherit',
//                     opacity: loading ? 0.75 : 1,
//                   }}
//                 >
//                   {loading ? (
//                     <>
//                       <span className="login-spinner" />
//                       <span>Signing in...</span>
//                     </>
//                   ) : (
//                     <>
//                       <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                         <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
//                         <polyline points="10 17 15 12 10 7" />
//                         <line x1="15" y1="12" x2="3" y2="12" />
//                       </svg>
//                       <span>Sign In</span>
//                     </>
//                   )}
//                 </button>
//               </form>

//               {/* Demo Credentials Box */}
//               <div style={{
//                 marginTop: '24px',
//                 padding: '14px 16px',
//                 background: '#f0fdfa',
//                 border: '1px solid #ccfbf1',
//                 borderRadius: '10px',
//                 textAlign: 'center',
//               }}>
//                 <p style={{
//                   margin: '0 0 5px 0',
//                   fontSize: '10px', fontWeight: '700',
//                   color: '#64748b',
//                   textTransform: 'uppercase',
//                   letterSpacing: '1px',
//                 }}>Demo Credentials</p>
//                 <p style={{
//                   margin: 0, fontSize: '13px', color: '#475569',
//                 }}>
//                   Username: <strong style={{ color: '#0d9488' }}>admin</strong>
//                   <span style={{ margin: '0 6px', color: '#cbd5e1' }}>|</span>
//                   Password: <strong style={{ color: '#0d9488' }}>admin123</strong>
//                 </p>
//               </div>

//               {/* Footer */}
//               <p style={{
//                 textAlign: 'center', margin: '20px 0 0 0',
//                 fontSize: '12px', color: '#94a3b8',
//               }}>
//                 © 2025 Shopindia. All rights reserved.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   )
// }

// export default Login;






import { useState, useEffect } from 'react'

function Login({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [shake, setShake] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  useEffect(() => {
    const firstInput = document.getElementById('login-username')
    if (firstInput) firstInput.focus()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    setTimeout(() => {
      if (username === 'admin' && password === 'admin123') {
        onLogin()
      } else {
        setError('Invalid username or password')
        setShake(true)
        setTimeout(() => setShake(false), 500)
      }
      setLoading(false)
    }, 800)
  }

  return (
    <>
      <style>{`
        @keyframes loginShake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-8px); }
          40%, 80% { transform: translateX(8px); }
        }
        @keyframes loginFadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes loginFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes loginFloat1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, -20px) scale(1.1); }
        }
        @keyframes loginFloat2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-20px, 30px) scale(1.05); }
        }
        @keyframes loginSpin {
          to { transform: rotate(360deg); }
        }
        @keyframes loginGlow {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.7; }
        }
        .login-shake { animation: loginShake 0.5s ease-in-out; }
        .login-fade-up { animation: loginFadeUp 0.7s ease-out forwards; }
        .login-fade-in { animation: loginFadeIn 0.9s ease-out forwards; }
        .login-float1 { animation: loginFloat1 8s ease-in-out infinite; }
        .login-float2 { animation: loginFloat2 10s ease-in-out infinite; }
        .login-glow { animation: loginGlow 3s ease-in-out infinite; }
        .login-spinner {
          width: 18px; height: 18px;
          border: 2.5px solid rgba(255,255,255,0.3);
          border-top-color: #fff;
          border-radius: 50%;
          animation: loginSpin 0.6s linear infinite;
          display: inline-block;
        }
        .login-input {
          background: rgba(255,255,255,0.04) !important;
          border: 1.5px solid rgba(255,255,255,0.08) !important;
          color: #e2e8f0 !important;
          transition: all 0.25s ease !important;
          font-family: inherit !important;
          box-sizing: border-box !important;
        }
        .login-input:focus {
          border-color: #22d3ee !important;
          box-shadow: 0 0 0 3px rgba(34,211,238,0.1) !important;
          outline: none !important;
          background: rgba(255,255,255,0.06) !important;
        }
        .login-input::placeholder { color: #4a5568 !important; }
        .login-btn {
          background: linear-gradient(135deg, #22d3ee 0%, #06b6d4 50%, #0891b2 100%) !important;
          transition: all 0.3s ease !important;
        }
        .login-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(34,211,238,0.3);
        }
        .login-btn:active:not(:disabled) { transform: translateY(0); }
        .login-feature-row:hover { transform: translateX(4px); }
        .login-feature-row { transition: transform 0.2s ease; }
        .login-eye-btn {
          position: absolute; right: 12px; top: 50%; transform: translateY(-50%);
          background: none; border: none; cursor: pointer; padding: 4px;
          color: #4a5568; transition: color 0.2s;
          display: flex; align-items: center; justify-content: center;
        }
        .login-eye-btn:hover { color: #22d3ee; }

        @media (max-width: 900px) {
          .login-left-section { display: none !important; }
          .login-right-section { flex: 1 !important; padding: 20px !important; }
          .login-card-box { max-width: 100% !important; }
        }
        @media (max-height: 680px) {
          .login-card-box { padding: 24px 20px !important; }
        }
      `}</style>

      {/* ===== FULL PAGE ===== */}
      <div style={{
        position: 'fixed', top: 0, left: 0,
        width: '100vw', height: '100vh',
        overflow: 'hidden',
        fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
      }}>

        {/* Background — dark but not too dark */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(160deg, #0f172a 0%, #1a2332 25%, #1e293b 50%, #1a2740 75%, #1e293b 100%)',
        }} />

        {/* Subtle dot pattern */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.02) 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }} />

        {/* Floating glow orbs */}
        <div className="login-float1 login-glow" style={{
          position: 'absolute', top: '-60px', right: '15%',
          width: '300px', height: '300px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34,211,238,0.08) 0%, transparent 70%)',
          filter: 'blur(50px)',
        }} />
        <div className="login-float2 login-glow" style={{
          position: 'absolute', bottom: '-80px', left: '8%',
          width: '350px', height: '350px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }} />
        <div style={{
          position: 'absolute', top: '40%', left: '45%',
          transform: 'translate(-50%, -50%)',
          width: '400px', height: '400px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.015) 0%, transparent 70%)',
        }} />

        {/* Top edge line accent */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(34,211,238,0.3), transparent)',
        }} />

        {/* ===== CONTENT WRAPPER ===== */}
        <div style={{
          position: 'relative', zIndex: 1,
          display: 'flex', width: '100%', height: '100%',
        }}>

          {/* ====== LEFT SECTION — WorkFit Branding ====== */}
          <div className="login-left-section login-fade-in" style={{
            flex: '1.1', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            padding: '48px', color: '#fff',
          }}>
            <div style={{ maxWidth: '460px' }}>
              {/* Logo */}
              <div style={{
                width: '64px', height: '64px', borderRadius: '16px',
                background: 'rgba(34,211,238,0.08)',
                border: '1px solid rgba(34,211,238,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '24px',
              }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>

              <h1 style={{
                fontSize: '34px', fontWeight: '800',
                margin: '0 0 4px 0', letterSpacing: '-0.5px',
                color: '#f1f5f9',
              }}>WorkFit</h1>

              <p style={{
                fontSize: '11px', fontWeight: '700',
                margin: '0 0 28px 0', color: '#22d3ee',
                textTransform: 'uppercase', letterSpacing: '3px',
                opacity: 0.8,
              }}>Admin Panel</p>

              <div style={{
                width: '40px', height: '2px', borderRadius: '2px',
                background: 'linear-gradient(90deg, #22d3ee, transparent)', marginBottom: '28px',
              }} />

              <h2 style={{
                fontSize: '22px', fontWeight: '600', lineHeight: '1.4',
                margin: '0 0 12px 0', color: '#cbd5e1',
              }}>Your problem is not lack of knowledge…</h2>

              <p style={{
                fontSize: '16px', fontWeight: '500', lineHeight: '1.5',
                margin: '0 0 8px 0', color: '#22d3ee',
              }}>it's lack of clarity.</p>

              <p style={{
                fontSize: '13px', lineHeight: '1.7', color: '#64748b',
                margin: '0 0 32px 0',
              }}>
                Clarity comes when someone understands you — not just gives advice. Manage your WorkFit dashboard and help students find their direction.
              </p>

              {/* Feature List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { text: 'Performance Analysis & Reality Check', icon: 'M9 19v-6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2zm0 0V9a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v10m-6 0a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2m0 0V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2z' },
                  { text: 'Training, Execution & Placement', icon: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z' },
                  { text: 'Career Clarity for Every Student', icon: 'M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4L12 14.01l-3-3' },
                ].map((item, i) => (
                  <div key={i} className="login-feature-row" style={{
                    display: 'flex', alignItems: 'center', gap: '12px',
                    fontSize: '13px', fontWeight: '500', color: '#94a3b8', cursor: 'default',
                  }}>
                    <div style={{
                      width: '32px', height: '32px', borderRadius: '8px',
                      background: 'rgba(34,211,238,0.06)',
                      border: '1px solid rgba(34,211,238,0.1)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#22d3ee" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d={item.icon} />
                      </svg>
                    </div>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ====== RIGHT SECTION — Login Card ====== */}
          <div className="login-right-section" style={{
            flex: '0.9', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            padding: '48px',
          }}>
            <div className={`login-card-box login-fade-up ${shake ? 'login-shake' : ''}`} style={{
              width: '100%', maxWidth: '390px',
              background: 'rgba(30, 41, 59, 0.6)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              borderRadius: '16px',
              padding: '32px 28px',
              border: '1px solid rgba(255,255,255,0.06)',
              boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
            }}>
              {/* Card Header */}
              <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                <div style={{
                  width: '50px', height: '50px', borderRadius: '14px',
                  background: 'rgba(34,211,238,0.08)',
                  border: '1px solid rgba(34,211,238,0.12)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 14px',
                }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#22d3ee" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                    <polyline points="10 17 15 12 10 7" />
                    <line x1="15" y1="12" x2="3" y2="12" />
                  </svg>
                </div>
                <h2 style={{
                  fontSize: '21px', fontWeight: '700',
                  color: '#f1f5f9', margin: '0 0 4px 0',
                }}>Admin Login</h2>
                <p style={{
                  fontSize: '13px', color: '#64748b', margin: '0',
                }}>Sign in to access your dashboard</p>
              </div>

              {/* Error Message */}
              {error && (
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  padding: '10px 14px', marginBottom: '18px',
                  background: 'rgba(239,68,68,0.08)',
                  border: '1px solid rgba(239,68,68,0.2)',
                  borderRadius: '8px', color: '#f87171', fontSize: '12.5px',
                  fontWeight: '500',
                }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  <span>{error}</span>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {/* Username */}
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#94a3b8', marginBottom: '5px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Username
                  </label>
                  <div style={{ position: 'relative' }}>
                    <div style={{
                      position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)',
                      pointerEvents: 'none',
                    }}>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#4a5568" strokeWidth="2" strokeLinecap="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    </div>
                    <input
                      id="login-username"
                      type="text"
                      className="login-input"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Enter username"
                      autoComplete="username"
                      required
                      style={{
                        width: '100%',
                        padding: '10px 14px 10px 38px',
                        borderRadius: '8px',
                        fontSize: '13.5px',
                      }}
                    />
                  </div>
                </div>

                {/* Password with Eye Toggle */}
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#94a3b8', marginBottom: '5px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Password
                  </label>
                  <div style={{ position: 'relative' }}>
                    <div style={{
                      position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)',
                      pointerEvents: 'none',
                    }}>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#4a5568" strokeWidth="2" strokeLinecap="round">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                      </svg>
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      className="login-input"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      autoComplete="current-password"
                      required
                      style={{
                        width: '100%',
                        padding: '10px 40px 10px 38px',
                        borderRadius: '8px',
                        fontSize: '13.5px',
                      }}
                    />
                    {/* Eye Toggle Button */}
                    <button
                      type="button"
                      className="login-eye-btn"
                      onClick={() => setShowPassword(!showPassword)}
                      tabIndex={-1}
                    >
                      {showPassword ? (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                          <line x1="1" y1="1" x2="23" y2="23" />
                        </svg>
                      ) : (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>

                {/* Remember Me */}
                <div style={{ display: 'flex', alignItems: 'center', marginTop: '-2px' }}>
                  <label style={{
                    display: 'flex', alignItems: 'center', gap: '7px',
                    fontSize: '12.5px', color: '#64748b', cursor: 'pointer',
                    userSelect: 'none',
                  }}>
                    <input type="checkbox" style={{
                      width: '15px', height: '15px',
                      accentColor: '#22d3ee', cursor: 'pointer',
                    }} />
                    <span>Remember me</span>
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="login-btn"
                  disabled={loading}
                  style={{
                    width: '100%',
                    padding: '11px',
                    color: '#0f172a',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '700',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    fontFamily: 'inherit',
                    opacity: loading ? 0.7 : 1,
                    letterSpacing: '0.3px',
                  }}
                >
                  {loading ? (
                    <>
                      <span className="login-spinner" style={{ borderTopColor: '#0f172a', borderColor: 'rgba(15,23,42,0.3)' }} />
                      <span>Signing in...</span>
                    </>
                  ) : (
                    <>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                        <polyline points="10 17 15 12 10 7" />
                        <line x1="15" y1="12" x2="3" y2="12" />
                      </svg>
                      <span>Sign In</span>
                    </>
                  )}
                </button>
              </form>

              {/* Demo Credentials */}
              <div style={{
                marginTop: '18px',
                padding: '11px 14px',
                background: 'rgba(34,211,238,0.04)',
                border: '1px solid rgba(34,211,238,0.1)',
                borderRadius: '8px',
                textAlign: 'center',
              }}>
                <p style={{
                  margin: '0 0 3px 0',
                  fontSize: '9.5px', fontWeight: '700',
                  color: '#4a5568',
                  textTransform: 'uppercase',
                  letterSpacing: '1.5px',
                }}>Demo Credentials</p>
                <p style={{
                  margin: 0, fontSize: '12.5px', color: '#64748b',
                }}>
                  Username: <strong style={{ color: '#22d3ee' }}>admin</strong>
                  <span style={{ margin: '0 6px', color: '#334155' }}>|</span>
                  Password: <strong style={{ color: '#22d3ee' }}>admin123</strong>
                </p>
              </div>

              {/* Footer */}
              <p style={{
                textAlign: 'center', margin: '14px 0 0 0',
                fontSize: '11px', color: '#334155',
              }}>
                © 2025 WorkFit. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Login