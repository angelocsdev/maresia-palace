import React, { useEffect, useState } from 'react';
import { db, auth } from '../firebase';
import { collection, getDocs, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import './AdminPanel.css';

const AdminPanel = () => {
  const [reservations, setReservations] = useState([]);
  const [editingReservation, setEditingReservation] = useState(null);
  const [editForm, setEditForm] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const fetchReservations = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'reservations'));
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setReservations(list);
      } catch (error) {
        console.error("Erro ao buscar reservas:", error);
      }
    };
    fetchReservations();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Tem certeza que deseja excluir esta reserva?")) {
      await deleteDoc(doc(db, 'reservations', id));
      setReservations(reservations.filter(r => r.id !== id));
    }
  };

  const startEdit = (reservation) => {
    setEditingReservation(reservation.id);
    setEditForm({ ...reservation });
  };

  const cancelEdit = () => {
    setEditingReservation(null);
    setEditForm({});
  };

  const saveEdit = async () => {
    try {
      const reservationRef = doc(db, 'reservations', editingReservation);
      await updateDoc(reservationRef, editForm);
      setReservations(reservations.map(res =>
        res.id === editingReservation ? { ...res, ...editForm } : res
      ));
      setEditingReservation(null);
      setEditForm({});
    } catch (error) {
      console.error("Erro ao salvar edição:", error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (error) {
      console.error("Erro ao fazer logout:", error);
    }
  };

  const handleBack = () => {
    navigate('/'); // volta para a rota principal (ajuste se quiser outra)
  };

  return (
    <div className="admin-panel">
      <h2>Painel Administrativo</h2>
      <button onClick={handleBack} className="back-btn">Voltar ao Site</button>
      <div className="admin-buttons">
        
        <button onClick={handleLogout} className="logout-btn">Sair</button>
      </div>

      {reservations.length === 0 ? (
        <p>Nenhuma reserva encontrada.</p>
      ) : (
        <div className="reservations-grid">
          {reservations.map(reservation => (
            <div key={reservation.id} className="reservation-card">
              <p><strong>Nome:</strong> {reservation.name}</p>
              <p><strong>Email:</strong> {reservation.email}</p>
              <p><strong>Check-in:</strong> {reservation.checkIn}</p>
              <p><strong>Check-out:</strong> {reservation.checkOut}</p>
              <p><strong>Hóspedes:</strong> {reservation.guests}</p>
              <p><strong>Tipo de Quarto:</strong> {reservation.roomType}</p>
              <div className="card-buttons">
                <button onClick={() => startEdit(reservation)}>Editar</button>
                <button onClick={() => handleDelete(reservation.id)}>Excluir</button>
              </div>
            </div>
          ))}
        </div>
        
      )}

      

      {editingReservation && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Editar Reserva</h3>
            <label>
              Nome:
              <input
                type="text"
                value={editForm.name}
                onChange={e => setEditForm({ ...editForm, name: e.target.value })}
              />
            </label>
            <label>
              Email:
              <input
                type="email"
                value={editForm.email}
                onChange={e => setEditForm({ ...editForm, email: e.target.value })}
              />
            </label>
            <label>
              Check-in:
              <input
                type="date"
                value={editForm.checkIn}
                onChange={e => setEditForm({ ...editForm, checkIn: e.target.value })}
              />
            </label>
            <label>
              Check-out:
              <input
                type="date"
                value={editForm.checkOut}
                onChange={e => setEditForm({ ...editForm, checkOut: e.target.value })}
              />
            </label>
            <label>
              Hóspedes:
              <input
                type="number"
                value={editForm.guests}
                onChange={e => setEditForm({ ...editForm, guests: e.target.value })}
              />
            </label>
            <label>
              Tipo de Quarto:
              <select
                value={editForm.roomType}
                onChange={e => setEditForm({ ...editForm, roomType: e.target.value })}
              >
                <option value="standard">Standard</option>
                <option value="deluxe">Deluxe</option>
                <option value="suite">Suíte</option>
              </select>
            </label>

            <div className="modal-buttons">
              <button onClick={saveEdit}>Salvar</button>
              <button onClick={cancelEdit}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
