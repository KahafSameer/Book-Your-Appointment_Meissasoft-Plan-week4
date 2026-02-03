import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";
import Card from "../components/Card";
import Toast from "../components/Toast";
import { theme } from "../styles/theme";

/**
 * Bookings page: client books slot (service + slot); list bookings in cards.
 * Admin sees all bookings with user info. Loading, error, toast. All inline styles.
 */
const Bookings = () => {
  const [services, setServices] = useState([]);
  const [slots, setSlots] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedService, setSelectedService] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);
  const { user: authUser, isAdmin } = useAuth();
  const canCancelBooking = (b) =>
    isAdmin || (authUser?.id && b.user && String(b.user._id) === String(authUser.id));

  const fetchData = async () => {
    setLoading(true);
    setError("");
    try {
      const [servicesRes, slotsRes, bookingsRes] = await Promise.all([
        api.get("/services"),
        api.get("/slots"),
        api.get("/bookings"),
      ]);
      setServices(servicesRes.data);
      setSlots(slotsRes.data);
      setBookings(bookingsRes.data);
    } catch (err) {
      if (err.response?.status === 404) {
        setError("Backend not found. Start backend: new terminal → cd slot-booking-backend → npm run dev. See BACKEND-NOT-FOUND.md");
      } else {
        setError(err.response?.data?.message || err.message || "Failed to fetch data");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateBooking = async (e) => {
    e.preventDefault();
    setError("");
    if (!selectedService || !selectedSlot) {
      setError("Please select both service and slot");
      return;
    }
    setSubmitting(true);
    try {
      const res = await api.post("/bookings", {
        slotId: selectedSlot,
        serviceId: selectedService,
      });
      setBookings((prev) => [res.data.booking, ...prev]);
      setSelectedService("");
      setSelectedSlot("");
      setSlots((prev) =>
        prev.map((s) =>
          s._id === selectedSlot ? { ...s, isBooked: true } : s
        )
      );
      setToast({ message: "Booking created.", type: "success" });
    } catch (err) {
      const msg = err.response?.data?.message;
      const status = err.response?.status;
      if (status === 404) {
        setError("Backend not found. Open a new terminal → cd slot-booking-backend → npm run dev. Then open http://localhost:5000/api in browser to verify. See BACKEND-NOT-FOUND.md");
      } else {
        setError(msg || (err.message || "Failed to create booking"));
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancelBooking = async (bookingId, slotId) => {
    if (!window.confirm("Cancel this booking? The slot will become available again.")) return;
    setError("");
    try {
      await api.delete(`/bookings/${bookingId}`);
      setBookings((prev) => prev.filter((b) => b._id !== bookingId));
      setSlots((prev) =>
        prev.map((s) => (s._id === slotId ? { ...s, isBooked: false } : s))
      );
      setToast({ message: "Booking cancelled.", type: "success" });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to cancel booking");
    }
  };

  const formatSlot = (slot) => {
    if (!slot) return "";
    const start = new Date(slot.startTime);
    const end = new Date(slot.endTime);
    return `${start.toLocaleDateString()} ${start.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} - ${end.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
  };

  const availableSlots = slots.filter((s) => !s.isBooked);

  const pageStyle = {
    ...theme.page,
    fontFamily: theme.font.family,
  };

  const containerStyle = {
    ...theme.container,
  };

  const titleStyle = {
    fontFamily: theme.font.family,
    fontSize: theme.font.size.xxl,
    fontWeight: theme.font.weight.bold,
    color: theme.colors.text,
    margin: "0 0 24px 0",
  };

  const errorStyle = {
    fontFamily: theme.font.family,
    fontSize: theme.font.size.sm,
    color: theme.colors.error,
    marginBottom: 16,
    padding: "12px 16px",
    borderRadius: theme.radius.md,
    backgroundColor: "#fef2f2",
    border: `1px solid ${theme.colors.error}`,
  };

  const formCardStyle = {
    ...theme.card,
    marginBottom: 32,
  };

  const formTitleStyle = {
    fontFamily: theme.font.family,
    fontSize: theme.font.size.lg,
    fontWeight: theme.font.weight.semibold,
    color: theme.colors.text,
    margin: "0 0 16px 0",
  };

  const formStyle = {
    display: "flex",
    flexDirection: "column",
    gap: 0,
  };

  const selectStyle = {
    width: "100%",
    boxSizing: "border-box",
    fontFamily: theme.font.family,
    fontSize: theme.font.size.base,
    padding: "10px 14px",
    borderRadius: theme.radius.md,
    border: `1px solid ${theme.colors.border}`,
    outline: "none",
    backgroundColor: "#fff",
    color: theme.colors.text,
    marginBottom: 16,
  };

  const loadingStyle = {
    fontFamily: theme.font.family,
    fontSize: theme.font.size.base,
    color: theme.colors.textMuted,
    margin: "24px 0",
  };

  const emptyStyle = {
    fontFamily: theme.font.family,
    fontSize: theme.font.size.base,
    color: theme.colors.textMuted,
    margin: "24px 0",
  };

  const listTitleStyle = {
    fontFamily: theme.font.family,
    fontSize: theme.font.size.lg,
    fontWeight: theme.font.weight.semibold,
    color: theme.colors.text,
    margin: "0 0 16px 0",
  };

  const gridStyle = {
    display: "flex",
    flexWrap: "wrap",
    gap: theme.spacing.md,
  };

  const itemCardStyle = {
    flex: "1 1 280px",
    minWidth: 280,
    maxWidth: "100%",
  };

  const cardTitleStyle = {
    fontFamily: theme.font.family,
    fontSize: theme.font.size.lg,
    fontWeight: theme.font.weight.semibold,
    color: theme.colors.text,
    margin: "0 0 8px 0",
  };

  const cardTimeStyle = {
    fontFamily: theme.font.family,
    fontSize: theme.font.size.sm,
    color: theme.colors.textMuted,
    margin: "0 0 4px 0",
  };

  const cardUserStyle = {
    fontFamily: theme.font.family,
    fontSize: 12,
    color: theme.colors.textLight,
    marginTop: 8,
  };

  return (
    <div style={pageStyle}>
      <Navbar />
      <div style={containerStyle}>
        <h2 style={titleStyle}>Bookings</h2>
        {error && <div style={errorStyle}>{error}</div>}

        {/* Client: Booking Form */}
        {!isAdmin && (
          <div style={formCardStyle}>
            <h3 style={formTitleStyle}>Book a slot</h3>
            <form onSubmit={handleCreateBooking} style={formStyle}>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                required
                style={selectStyle}
              >
                <option value="">Select service</option>
                {services.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.name}
                  </option>
                ))}
              </select>
              <select
                value={selectedSlot}
                onChange={(e) => setSelectedSlot(e.target.value)}
                required
                style={selectStyle}
              >
                <option value="">Select slot</option>
                {availableSlots.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.service?.name} - {formatSlot(s)}
                  </option>
                ))}
              </select>
              <Button
                type="submit"
                variant="success"
                disabled={submitting || availableSlots.length === 0}
              >
                {submitting ? "Booking..." : "Book Slot"}
              </Button>
            </form>
          </div>
        )}

        {/* List of Bookings */}
        {loading ? (
          <p style={loadingStyle}>Loading bookings...</p>
        ) : bookings.length === 0 ? (
          <p style={emptyStyle}>No bookings yet.</p>
        ) : (
          <div>
            <h3 style={listTitleStyle}>
              {isAdmin ? "All bookings" : "Your bookings"}
            </h3>
            <div style={gridStyle}>
              {bookings.map((b) => (
                <div key={b._id} style={itemCardStyle}>
                  <Card>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                      <div style={{ flex: 1 }}>
                        <p style={cardTitleStyle}>
                          {b.service?.name || "Service"}
                        </p>
                        <p style={cardTimeStyle}>{formatSlot(b.slot)}</p>
                        {isAdmin && b.user && (
                          <p style={cardUserStyle}>
                            User: {b.user.email} ({b.user.name})
                          </p>
                        )}
                      </div>
                      {canCancelBooking(b) && (
                        <Button
                          type="button"
                          variant="danger"
                          onClick={() => handleCancelBooking(b._id, b.slot?._id || b.slot)}
                          style={{ flexShrink: 0 }}
                        >
                          Cancel
                        </Button>
                      )}
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default Bookings;
