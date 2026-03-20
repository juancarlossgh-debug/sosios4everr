import React, { useState, useEffect, useRef } from "react";

const SAMPLE_USERS = [
  {
    id: 1,
    name: 'Lucía',
    age: 27,
    gender: 'mujer',
    photo: 'https://randomuser.me/api/portraits/women/44.jpg',
    location: 'Madrid, España',
    looking: 'Busco una amistad sincera y quizás algo más especial 💫',
    interests: ['Senderismo', 'Café', 'Libros'],
    liked: [],
    matched: [],
  },
  {
    id: 2,
    name: 'Carlos',
    age: 31,
    gender: 'hombre',
    photo: 'https://randomuser.me/api/portraits/men/32.jpg',
    location: 'Barcelona, España',
    looking: 'Quiero conocer personas interesantes y vivir aventuras 🌍',
    interests: ['Viajes', 'Música', 'Cocina'],
    liked: [],
    matched: [],
  },
  {
    id: 3,
    name: 'Sofía',
    age: 24,
    gender: 'mujer',
    photo: 'https://randomuser.me/api/portraits/women/68.jpg',
    location: 'Valencia, España',
    looking: 'Buscando mi media naranja 🍊 o simplemente buenos planes',
    interests: ['Yoga', 'Arte', 'Series'],
    liked: [],
    matched: [],
  },
  {
    id: 4,
    name: 'Marcos',
    age: 29,
    gender: 'hombre',
    photo: 'https://randomuser.me/api/portraits/men/75.jpg',
    location: 'Sevilla, España',
    looking: 'Alguien con quien compartir risas y silencio 🎶',
    interests: ['Fotografía', 'Flamenco', 'Naturaleza'],
    liked: [],
    matched: [],
  },
];

const HEART = '♥';
const CROSS = '✕';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --rose: #e8304a;
    --blush: #ffd6dd;
    --cream: #fff8f5;
    --deep: #1a0a0e;
    --muted: #8c6b72;
    --card: #ffffff;
    --gold: #c9a84c;
    --radius: 20px;
    --shadow: 0 8px 40px rgba(232,48,74,0.12);
  }

  body { font-family: 'DM Sans', sans-serif; background: var(--cream); color: var(--deep); min-height: 100vh; }

  .app { max-width: 430px; margin: 0 auto; min-height: 100vh; position: relative; background: var(--cream); overflow: hidden; }

  /* HEADER */
  .header {
    background: var(--deep);
    padding: 16px 24px;
    display: flex; align-items: center; justify-content: space-between;
    position: sticky; top: 0; z-index: 100;
    border-bottom: 1px solid rgba(255,255,255,0.06);
  }
  .logo { font-family: 'Playfair Display', serif; color: var(--rose); font-size: 1.4rem; letter-spacing: -0.5px; }
  .logo span { color: var(--gold); font-style: italic; }
  .avatar-pill {
    width: 36px; height: 36px; border-radius: 50%;
    background: var(--rose); border: 2px solid var(--gold);
    overflow: hidden; cursor: pointer;
  }
  .avatar-pill img { width: 100%; height: 100%; object-fit: cover; }

  /* NAV */
  .nav {
    position: fixed; bottom: 0; left: 50%; transform: translateX(-50%);
    width: 430px; background: var(--deep);
    display: flex; justify-content: space-around;
    padding: 12px 0 20px; z-index: 100;
    border-top: 1px solid rgba(255,255,255,0.08);
  }
  .nav-btn {
    background: none; border: none; cursor: pointer;
    display: flex; flex-direction: column; align-items: center; gap: 4px;
    color: var(--muted); transition: color .2s;
    font-size: 0.65rem; font-family: 'DM Sans', sans-serif; letter-spacing: .5px;
  }
  .nav-btn.active { color: var(--rose); }
  .nav-icon { font-size: 1.3rem; }

  /* SCREENS */
  .screen { padding: 20px 20px 90px; }

  /* CARD SWIPE */
  .card-stack { position: relative; height: 520px; margin-bottom: 20px; }
  .profile-card {
    position: absolute; inset: 0;
    background: var(--card);
    border-radius: var(--radius);
    overflow: hidden;
    box-shadow: var(--shadow);
    transition: transform .4s cubic-bezier(.17,.67,.35,1.2), opacity .3s;
    cursor: grab;
  }
  .profile-card.swipe-left { transform: translateX(-110%) rotate(-15deg); opacity: 0; }
  .profile-card.swipe-right { transform: translateX(110%) rotate(15deg); opacity: 0; }
  .card-img { width: 100%; height: 340px; object-fit: cover; display: block; }
  .card-body { padding: 16px 20px; }
  .card-name { font-family: 'Playfair Display', serif; font-size: 1.5rem; }
  .card-location { color: var(--muted); font-size: .8rem; margin-top: 2px; }
  .card-looking { font-size: .85rem; margin: 10px 0 8px; color: var(--deep); }
  .tags { display: flex; gap: 6px; flex-wrap: wrap; }
  .tag {
    background: var(--blush); color: var(--rose);
    padding: 4px 10px; border-radius: 20px; font-size: .72rem; font-weight: 500;
  }
  .card-gradient {
    position: absolute; bottom: 0; left: 0; right: 0; height: 180px;
    background: linear-gradient(to top, rgba(26,10,14,.9), transparent);
    pointer-events: none;
  }

  /* BUTTONS */
  .action-btns {
    display: flex; justify-content: center; gap: 24px; margin-top: 16px;
  }
  .action-btn {
    width: 64px; height: 64px; border-radius: 50%; border: none; cursor: pointer;
    font-size: 1.5rem; display: flex; align-items: center; justify-content: center;
    transition: transform .15s, box-shadow .15s;
    box-shadow: 0 4px 20px rgba(0,0,0,.12);
  }
  .action-btn:hover { transform: scale(1.1); }
  .btn-nope { background: #fff; color: #aaa; }
  .btn-like { background: var(--rose); color: #fff; font-size: 1.7rem; }

  /* MATCH POPUP */
  .match-overlay {
    position: fixed; inset: 0; background: rgba(26,10,14,.92);
    z-index: 200; display: flex; align-items: center; justify-content: center;
    animation: fadeIn .3s;
  }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  .match-box {
    background: var(--card); border-radius: 28px; padding: 36px 28px; text-align: center;
    max-width: 340px; width: 90%; animation: popIn .4s cubic-bezier(.17,.67,.35,1.3);
  }
  @keyframes popIn { from { transform: scale(.7); opacity: 0; } to { transform: scale(1); opacity: 1; } }
  .match-hearts { font-size: 3rem; margin-bottom: 8px; animation: pulse 1s infinite; }
  @keyframes pulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.2); } }
  .match-title { font-family: 'Playfair Display', serif; font-size: 2rem; color: var(--rose); }
  .match-sub { color: var(--muted); font-size: .9rem; margin: 8px 0 20px; }
  .match-avatars { display: flex; justify-content: center; gap: 12px; margin-bottom: 24px; }
  .match-avatar { width: 80px; height: 80px; border-radius: 50%; border: 3px solid var(--gold); object-fit: cover; }
  .match-btn {
    width: 100%; padding: 14px; border-radius: 50px; border: none; cursor: pointer;
    background: var(--rose); color: #fff; font-size: 1rem; font-family: 'DM Sans', sans-serif;
    font-weight: 500; margin-bottom: 10px;
  }
  .match-btn.secondary { background: transparent; color: var(--rose); border: 2px solid var(--rose); }

  /* REGISTER */
  .register-wrap { padding: 24px 20px 100px; }
  .reg-title { font-family: 'Playfair Display', serif; font-size: 2rem; color: var(--rose); margin-bottom: 6px; }
  .reg-sub { color: var(--muted); font-size: .9rem; margin-bottom: 28px; }
  .photo-upload {
    width: 120px; height: 120px; border-radius: 50%; border: 3px dashed var(--rose);
    margin: 0 auto 24px; display: flex; align-items: center; justify-content: center;
    cursor: pointer; background: var(--blush); overflow: hidden; position: relative;
  }
  .photo-upload img { width: 100%; height: 100%; object-fit: cover; }
  .photo-icon { font-size: 2.5rem; color: var(--rose); }
  .field { margin-bottom: 18px; }
  .field label { display: block; font-size: .8rem; color: var(--muted); margin-bottom: 6px; font-weight: 500; letter-spacing: .3px; text-transform: uppercase; }
  .field input, .field textarea, .field select {
    width: 100%; padding: 13px 16px; border-radius: 12px;
    border: 1.5px solid #e8d5d9; background: #fff;
    font-size: .95rem; font-family: 'DM Sans', sans-serif; color: var(--deep);
    outline: none; transition: border-color .2s;
  }
  .field input:focus, .field textarea:focus, .field select:focus { border-color: var(--rose); }
  .field textarea { resize: none; height: 88px; }
  .gender-row { display: flex; gap: 10px; }
  .gender-btn {
    flex: 1; padding: 12px; border-radius: 12px; border: 1.5px solid #e8d5d9;
    background: #fff; cursor: pointer; font-family: 'DM Sans', sans-serif;
    font-size: .9rem; transition: all .2s; color: var(--deep);
  }
  .gender-btn.active { background: var(--rose); color: #fff; border-color: var(--rose); }
  .location-row {
    display: flex; align-items: center; gap: 10px;
    background: var(--blush); border-radius: 12px; padding: 13px 16px;
    cursor: pointer; color: var(--rose); font-size: .9rem;
  }
  .submit-btn {
    width: 100%; padding: 16px; border-radius: 50px; border: none; cursor: pointer;
    background: var(--rose); color: #fff; font-size: 1rem; font-weight: 500;
    font-family: 'DM Sans', sans-serif; margin-top: 8px; letter-spacing: .3px;
    box-shadow: 0 4px 20px rgba(232,48,74,.35); transition: transform .15s;
  }
  .submit-btn:hover { transform: translateY(-2px); }

  /* MATCHES SCREEN */
  .section-title { font-family: 'Playfair Display', serif; font-size: 1.4rem; margin-bottom: 16px; }
  .matches-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .match-card {
    border-radius: 16px; overflow: hidden; position: relative; height: 200px;
    box-shadow: 0 4px 20px rgba(0,0,0,.1); cursor: pointer;
  }
  .match-card img { width: 100%; height: 100%; object-fit: cover; }
  .match-card-info {
    position: absolute; bottom: 0; left: 0; right: 0;
    background: linear-gradient(transparent, rgba(26,10,14,.85));
    padding: 12px; color: #fff;
  }
  .match-card-name { font-family: 'Playfair Display', serif; font-size: 1rem; }
  .match-card-badge {
    position: absolute; top: 10px; right: 10px;
    background: var(--gold); color: var(--deep); font-size: .65rem; font-weight: 700;
    padding: 3px 8px; border-radius: 20px;
  }
  .empty-state { text-align: center; padding: 60px 20px; color: var(--muted); }
  .empty-icon { font-size: 3rem; margin-bottom: 12px; }

  /* PROFILE SCREEN */
  .profile-header { text-align: center; padding: 28px 0 20px; }
  .profile-photo {
    width: 100px; height: 100px; border-radius: 50%;
    border: 3px solid var(--gold); object-fit: cover; margin: 0 auto 12px; display: block;
  }
  .profile-name-big { font-family: 'Playfair Display', serif; font-size: 1.6rem; }
  .profile-loc { color: var(--muted); font-size: .85rem; margin-top: 4px; }
  .profile-card-inner { background: var(--card); border-radius: var(--radius); padding: 20px; margin-bottom: 14px; box-shadow: 0 2px 16px rgba(0,0,0,.06); }
  .profile-card-inner h3 { font-size: .75rem; color: var(--muted); text-transform: uppercase; letter-spacing: .5px; margin-bottom: 10px; }
  .profile-card-inner p { font-size: .95rem; line-height: 1.5; }
  .edit-btn {
    width: 100%; padding: 14px; border-radius: 50px; background: transparent;
    border: 2px solid var(--rose); color: var(--rose); cursor: pointer;
    font-family: 'DM Sans', sans-serif; font-size: .95rem; font-weight: 500;
  }
`;

export default function Sosios4ever() {
  const [screen, setScreen] = useState('discover');
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState(SAMPLE_USERS);
  const [cardIndex, setCardIndex] = useState(0);
  const [swipeDir, setSwipeDir] = useState(null);
  const [showMatch, setShowMatch] = useState(null);
  const [matches, setMatches] = useState([]);
  const [form, setForm] = useState({
    name: '',
    age: '',
    gender: '',
    location: '',
    looking: '',
    photo: null,
    interests: '',
  });
  const [locationGranted, setLocationGranted] = useState(false);
  const fileRef = useRef();

  const currentCard = users[cardIndex];

  const handleSwipe = (dir) => {
    if (!currentCard) return;
    setSwipeDir(dir);
    setTimeout(() => {
      if (dir === 'right') {
        // Simulate random match
        const isMatch = Math.random() > 0.4;
        if (isMatch) {
          setShowMatch(currentCard);
          setMatches((prev) => [...prev, currentCard]);
        }
      }
      setSwipeDir(null);
      setCardIndex((i) => i + 1);
    }, 400);
  };

  const handleRegister = () => {
    if (!form.name || !form.age || !form.gender)
      return alert('Por favor completa los campos obligatorios');
    const newUser = {
      id: Date.now(),
      ...form,
      photo: form.photo || 'https://randomuser.me/api/portraits/lego/1.jpg',
      interests: form.interests
        ? form.interests.split(',').map((s) => s.trim())
        : [],
      liked: [],
      matched: [],
    };
    setCurrentUser(newUser);
    setScreen('discover');
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setForm((f) => ({ ...f, photo: url }));
  };

  const handleLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => {
          setLocationGranted(true);
          setForm((f) => ({ ...f, location: 'Ubicación activada 📍' }));
        },
        () => setForm((f) => ({ ...f, location: 'Madrid, España' }))
      );
    }
  };

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        {/* HEADER */}
        <header className="header">
          <div className="logo">
            Sosios<span>4ever</span> {HEART}
          </div>
          {currentUser ? (
            <div className="avatar-pill" onClick={() => setScreen('profile')}>
              <img src={currentUser.photo} alt="yo" />
            </div>
          ) : (
            <button
              style={{
                background: 'none',
                border: 'none',
                color: '#c9a84c',
                cursor: 'pointer',
                fontSize: '.85rem',
              }}
              onClick={() => setScreen('register')}
            >
              Regístrate
            </button>
          )}
        </header>

        {/* MATCH POPUP */}
        {showMatch && (
          <div className="match-overlay" onClick={() => setShowMatch(null)}>
            <div className="match-box" onClick={(e) => e.stopPropagation()}>
              <div className="match-hearts">♥ ♥ ♥</div>
              <div className="match-title">¡Es un Match!</div>
              <p className="match-sub">
                Tú y {showMatch.name} os habéis gustado mutuamente
              </p>
              <div className="match-avatars">
                <img
                  className="match-avatar"
                  src={
                    currentUser?.photo ||
                    'https://randomuser.me/api/portraits/lego/2.jpg'
                  }
                  alt="yo"
                />
                <img
                  className="match-avatar"
                  src={showMatch.photo}
                  alt={showMatch.name}
                />
              </div>
              <button
                className="match-btn"
                onClick={() => {
                  setShowMatch(null);
                  setScreen('matches');
                }}
              >
                Ver matches 💬
              </button>
              <button
                className="match-btn secondary"
                onClick={() => setShowMatch(null)}
              >
                Seguir explorando
              </button>
            </div>
          </div>
        )}

        {/* DISCOVER */}
        {screen === 'discover' && (
          <div className="screen">
            {!currentUser && (
              <div
                style={{
                  background: 'linear-gradient(135deg,#e8304a,#c9a84c)',
                  borderRadius: 16,
                  padding: '16px 20px',
                  marginBottom: 20,
                  color: '#fff',
                }}
              >
                <div
                  style={{
                    fontFamily: "'Playfair Display',serif",
                    fontSize: '1.1rem',
                    marginBottom: 4,
                  }}
                >
                  ¡Bienvenido a Sosios4ever!
                </div>
                <div style={{ fontSize: '.82rem', opacity: 0.9 }}>
                  Regístrate para guardar tus matches y conectar con personas
                  increíbles.
                </div>
                <button
                  onClick={() => setScreen('register')}
                  style={{
                    marginTop: 10,
                    background: '#fff',
                    color: '#e8304a',
                    border: 'none',
                    borderRadius: 20,
                    padding: '8px 18px',
                    cursor: 'pointer',
                    fontSize: '.85rem',
                    fontWeight: 600,
                  }}
                >
                  Crear perfil →
                </button>
              </div>
            )}

            {currentCard ? (
              <>
                <div className="card-stack">
                  <div
                    className={`profile-card ${
                      swipeDir === 'left'
                        ? 'swipe-left'
                        : swipeDir === 'right'
                        ? 'swipe-right'
                        : ''
                    }`}
                  >
                    <img
                      className="card-img"
                      src={currentCard.photo}
                      alt={currentCard.name}
                    />
                    <div className="card-gradient" />
                    <div className="card-body">
                      <div className="card-name">
                        {currentCard.name}, {currentCard.age}
                      </div>
                      <div className="card-location">
                        📍 {currentCard.location}
                      </div>
                      <div className="card-looking">
                        "{currentCard.looking}"
                      </div>
                      <div className="tags">
                        {currentCard.interests.map((t) => (
                          <span key={t} className="tag">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="action-btns">
                  <button
                    className="action-btn btn-nope"
                    onClick={() => handleSwipe('left')}
                  >
                    ✕
                  </button>
                  <button
                    className="action-btn btn-like"
                    onClick={() => handleSwipe('right')}
                  >
                    ♥
                  </button>
                </div>
              </>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">🎉</div>
                <div
                  style={{
                    fontFamily: "'Playfair Display',serif",
                    fontSize: '1.3rem',
                    marginBottom: 8,
                  }}
                >
                  Has visto todos los perfiles
                </div>
                <div style={{ fontSize: '.9rem' }}>
                  Vuelve más tarde para conocer más Sosios
                </div>
              </div>
            )}
          </div>
        )}

        {/* MATCHES */}
        {screen === 'matches' && (
          <div className="screen">
            <div className="section-title">Tus Matches {HEART}</div>
            {matches.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">💔</div>
                <div
                  style={{
                    fontFamily: "'Playfair Display',serif",
                    fontSize: '1.2rem',
                    marginBottom: 8,
                  }}
                >
                  Sin matches aún
                </div>
                <div style={{ fontSize: '.9rem' }}>
                  Ve a descubrir y dale like a alguien
                </div>
                <button
                  className="submit-btn"
                  style={{ marginTop: 20, width: 'auto', padding: '12px 28px' }}
                  onClick={() => setScreen('discover')}
                >
                  Descubrir →
                </button>
              </div>
            ) : (
              <div className="matches-grid">
                {matches.map((m) => (
                  <div key={m.id} className="match-card">
                    <img src={m.photo} alt={m.name} />
                    <div className="match-card-badge">Match ♥</div>
                    <div className="match-card-info">
                      <div className="match-card-name">
                        {m.name}, {m.age}
                      </div>
                      <div style={{ fontSize: '.72rem', opacity: 0.8 }}>
                        📍 {m.location}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* REGISTER */}
        {screen === 'register' && (
          <div className="register-wrap">
            <div className="reg-title">Crea tu perfil</div>
            <p className="reg-sub">
              Cuéntanos quién eres y qué buscas en la vida
            </p>

            <div
              className="photo-upload"
              onClick={() => fileRef.current.click()}
            >
              {form.photo ? (
                <img src={form.photo} alt="foto" />
              ) : (
                <span className="photo-icon">📷</span>
              )}
            </div>
            <input
              type="file"
              ref={fileRef}
              accept="image/*"
              style={{ display: 'none' }}
              onChange={handlePhoto}
            />

            <div className="field">
              <label>Nombre *</label>
              <input
                placeholder="¿Cómo te llamas?"
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
              />
            </div>
            <div className="field">
              <label>Edad *</label>
              <input
                type="number"
                placeholder="Tu edad"
                min={18}
                max={99}
                value={form.age}
                onChange={(e) =>
                  setForm((f) => ({ ...f, age: e.target.value }))
                }
              />
            </div>
            <div className="field">
              <label>Género *</label>
              <div className="gender-row">
                {['mujer', 'hombre', 'otro'].map((g) => (
                  <button
                    key={g}
                    className={`gender-btn ${
                      form.gender === g ? 'active' : ''
                    }`}
                    onClick={() => setForm((f) => ({ ...f, gender: g }))}
                  >
                    {g === 'mujer'
                      ? '👩 Mujer'
                      : g === 'hombre'
                      ? '👨 Hombre'
                      : '✨ Otro'}
                  </button>
                ))}
              </div>
            </div>
            <div className="field">
              <label>Ubicación</label>
              <div className="location-row" onClick={handleLocation}>
                <span>{locationGranted ? '✅' : '📍'}</span>
                <span>{form.location || 'Activar mi ubicación'}</span>
              </div>
            </div>
            <div className="field">
              <label>¿Qué buscas en la vida?</label>
              <textarea
                placeholder="Una relación seria, nuevas amistades, aventuras... cuéntanos todo 🌟"
                value={form.looking}
                onChange={(e) =>
                  setForm((f) => ({ ...f, looking: e.target.value }))
                }
              />
            </div>
            <div className="field">
              <label>Intereses (separados por coma)</label>
              <input
                placeholder="Música, viajes, café, yoga..."
                value={form.interests}
                onChange={(e) =>
                  setForm((f) => ({ ...f, interests: e.target.value }))
                }
              />
            </div>

            <button className="submit-btn" onClick={handleRegister}>
              ¡Empezar a conectar! {HEART}
            </button>
          </div>
        )}

        {/* PROFILE */}
        {screen === 'profile' && currentUser && (
          <div className="screen">
            <div className="profile-header">
              <img className="profile-photo" src={currentUser.photo} alt="yo" />
              <div className="profile-name-big">
                {currentUser.name}, {currentUser.age}
              </div>
              <div className="profile-loc">📍 {currentUser.location}</div>
            </div>
            <div className="profile-card-inner">
              <h3>Qué busco</h3>
              <p>{currentUser.looking || '—'}</p>
            </div>
            <div className="profile-card-inner">
              <h3>Intereses</h3>
              <div className="tags">
                {(Array.isArray(currentUser.interests)
                  ? currentUser.interests
                  : (currentUser.interests || '')
                      .split(',')
                      .map((s) => s.trim())
                ).map(
                  (t, i) =>
                    t && (
                      <span key={i} className="tag">
                        {t}
                      </span>
                    )
                )}
              </div>
            </div>
            <div
              className="profile-card-inner"
              style={{ display: 'flex', justifyContent: 'space-between' }}
            >
              <div>
                <h3>Matches</h3>
                <p
                  style={{
                    fontSize: '1.8rem',
                    fontFamily: "'Playfair Display',serif",
                    color: '#e8304a',
                  }}
                >
                  {matches.length}
                </p>
              </div>
              <div>
                <h3>Perfiles vistos</h3>
                <p
                  style={{
                    fontSize: '1.8rem',
                    fontFamily: "'Playfair Display',serif",
                    color: '#c9a84c',
                  }}
                >
                  {cardIndex}
                </p>
              </div>
            </div>
            <button className="edit-btn" onClick={() => setScreen('register')}>
              Editar perfil
            </button>
          </div>
        )}

        {/* BOTTOM NAV */}
        <nav className="nav">
          {[
            { id: 'discover', icon: '🔥', label: 'Descubrir' },
            { id: 'matches', icon: '♥', label: 'Matches' },
            {
              id: currentUser ? 'profile' : 'register',
              icon: '👤',
              label: currentUser ? 'Perfil' : 'Entrar',
            },
          ].map((n) => (
            <button
              key={n.id}
              className={`nav-btn ${screen === n.id ? 'active' : ''}`}
              onClick={() => setScreen(n.id)}
            >
              <span className="nav-icon">{n.icon}</span>
              {n.label}
            </button>
          ))}
        </nav>
      </div>
    </>
  );
}
