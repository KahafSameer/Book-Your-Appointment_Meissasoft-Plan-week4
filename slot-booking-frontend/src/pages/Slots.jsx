import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";
import Card from "../components/Card";
import Toast from "../components/Toast";
import { theme } from "../styles/theme";

/**
 * Slots page: list slots in cards; admin can add new slot (service + start/end).
 * Loading, error, toast. All inline styles.
 */
const Slots = () => {
  const [slots, setSlots] = useState([]);
  const [services, setServices] = useState([]);
  const [serviceId, setServiceId] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);
  const { isAdmin } = useAuth();

  const fetchSlots = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/slots");
      setSlots(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch slots");
    } finally {
      setLoading(false);
    }
  };

  const fetchServices = async () => {
    try {
      const res = await api.get("/services");
      setServices(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchSlots();
    fetchServices();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await api.post("/slots", {
        service: serviceId,
        startTime: new Date(startTime).toISOString(),
        endTime: new Date(endTime).toISOString(),
      });
      setSlots((prev) => [...prev, res.data]);
      setServiceId("");
      setStartTime("");
      setEndTime("");
      setToast({ message: "Slot added.", type: "success" });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create slot");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteSlot = async (slotId, label) => {
    if (!window.confirm(`Delete slot "${label}"? This will fail if it has a booking.`)) return;
    setError("");
    try {
      await api.delete(`/slots/${slotId}`);
      setSlots((prev) => prev.filter((s) => s._id !== slotId));
      setToast({ message: "Slot deleted.", type: "success" });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete slot");
    }
  };

  const formatSlotTime = (slot) => {
    const start = new Date(slot.startTime);
    const end = new Date(slot.endTime);
    return `${start.toLocaleDateString()} ${start.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} - ${end.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
  };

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

  const formGridStyle = {
    display: "flex",
    flexWrap: "wrap",
    gap: 16,
  };

  const formGridItemStyle = {
    flex: "1 1 200px",
    minWidth: 200,
  };

  const labelStyle = {
    display: "block",
    fontFamily: theme.font.family,
    fontSize: theme.font.size.sm,
    fontWeight: theme.font.weight.medium,
    color: theme.colors.textMuted,
    marginBottom: 8,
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

  const gridStyle = {
    display: "flex",
    flexWrap: "wrap",
    gap: theme.spacing.md,
  };

  const itemCardStyle = {
    flex: "1 1 260px",
    minWidth: 260,
    maxWidth: "100%",
  };

  const cardBookedStyle = {
    borderColor: "#f59e0b",
    backgroundColor: "#fffbeb",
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
    margin: "0 0 8px 0",
  };

  const bookedBadgeStyle = {
    fontFamily: theme.font.family,
    fontSize: 12,
    fontWeight: theme.font.weight.medium,
    color: "#b45309",
    marginTop: 8,
  };

  return (
    <div style={pageStyle}>
      <Navbar />
      <div style={containerStyle}>
        <h2 style={titleStyle}>Slots</h2>
        {error && <div style={errorStyle}>{error}</div>}

        {/* Admin: Create Slot Form */}
        {isAdmin && (
          <div style={formCardStyle}>
            <h3 style={formTitleStyle}>Add new slot</h3>
            <form onSubmit={handleCreate}>
              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Service</label>
                <select
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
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
              </div>
              <div style={formGridStyle}>
                <div style={formGridItemStyle}>
                  <label style={labelStyle}>Start (date & time)</label>
                  <input
                    type="datetime-local"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    required
                    style={selectStyle}
                  />
                </div>
                <div style={formGridItemStyle}>
                  <label style={labelStyle}>End (date & time)</label>
                  <input
                    type="datetime-local"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    required
                    style={selectStyle}
                  />
                </div>
              </div>
              <div style={{ marginTop: 16 }}>
                <Button type="submit" variant="primary" disabled={submitting}>
                  {submitting ? "Adding..." : "Add Slot"}
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* List of Slots */}
        {loading ? (
          <p style={loadingStyle}>Loading slots...</p>
        ) : slots.length === 0 ? (
          <p style={emptyStyle}>No slots yet.</p>
        ) : (
          <div style={gridStyle}>
            {slots.map((slot) => (
              <div key={slot._id} style={itemCardStyle}>
                <Card style={slot.isBooked ? cardBookedStyle : {}}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                    <div style={{ flex: 1 }}>
                      <h3 style={cardTitleStyle}>
                        {slot.service?.name || "Service"}
                      </h3>
                      <p style={cardTimeStyle}>{formatSlotTime(slot)}</p>
                      {slot.isBooked && (
                        <span style={bookedBadgeStyle}>Booked</span>
                      )}
                    </div>
                    {isAdmin && (
                      <Button
                        type="button"
                        variant="danger"
                        onClick={() => handleDeleteSlot(slot._id, `${slot.service?.name} - ${formatSlotTime(slot)}`)}
                        style={{ flexShrink: 0 }}
                      >
                        Delete
                      </Button>
                    )}
                  </div>
                </Card>
              </div>
            ))}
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

export default Slots;
