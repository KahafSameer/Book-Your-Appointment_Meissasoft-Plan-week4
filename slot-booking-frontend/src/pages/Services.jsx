import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";
import Input from "../components/Input";
import Card from "../components/Card";
import Toast from "../components/Toast";
import { theme } from "../styles/theme";

/**
 * Services page: list services in cards; admin can add new service via form.
 * Loading state, error messages, optional toast. All inline styles.
 */
const Services = () => {
  const [services, setServices] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);
  const { isAdmin } = useAuth();

  const fetchServices = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/services");
      setServices(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch services");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await api.post("/services", {
        name: name.trim(),
        description: description.trim(),
      });
      setServices((prev) => [...prev, res.data]);
      setName("");
      setDescription("");
      setToast({ message: "Service added.", type: "success" });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create service");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (serviceId, serviceName) => {
    if (!window.confirm(`Delete service "${serviceName}"? This will fail if it has slots or bookings.`)) return;
    setError("");
    try {
      await api.delete(`/services/${serviceId}`);
      setServices((prev) => prev.filter((s) => s._id !== serviceId));
      setToast({ message: "Service deleted.", type: "success" });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete service");
    }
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

  const formStyle = {
    display: "flex",
    flexDirection: "column",
    gap: 0,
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

  const cardTitleStyle = {
    fontFamily: theme.font.family,
    fontSize: theme.font.size.lg,
    fontWeight: theme.font.weight.semibold,
    color: theme.colors.text,
    margin: "0 0 8px 0",
  };

  const cardDescStyle = {
    fontFamily: theme.font.family,
    fontSize: theme.font.size.sm,
    color: theme.colors.textMuted,
    margin: 0,
    lineHeight: 1.4,
  };

  return (
    <div style={pageStyle}>
      <Navbar />
      <div style={containerStyle}>
        <h2 style={titleStyle}>Services</h2>
        {error && <div style={errorStyle}>{error}</div>}

        {/* Admin: Create Service Form */}
        {isAdmin && (
          <div style={formCardStyle}>
            <h3 style={formTitleStyle}>Add new service</h3>
            <form onSubmit={handleCreate} style={formStyle}>
              <Input
                placeholder="Service name"
                value={name}
                onChange={setName}
                required
              />
              <Input
                placeholder="Description (optional)"
                value={description}
                onChange={setDescription}
              />
              <div style={{ marginTop: 8 }}>
                <Button type="submit" variant="primary" disabled={submitting}>
                  {submitting ? "Adding..." : "Add Service"}
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* List of Services */}
        {loading ? (
          <p style={loadingStyle}>Loading services...</p>
        ) : services.length === 0 ? (
          <p style={emptyStyle}>No services yet.</p>
        ) : (
          <div style={gridStyle}>
            {services.map((service) => (
              <div key={service._id} style={itemCardStyle}>
                <Card>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                    <div style={{ flex: 1 }}>
                      <h3 style={cardTitleStyle}>{service.name}</h3>
                      {service.description && (
                        <p style={cardDescStyle}>{service.description}</p>
                      )}
                    </div>
                    {isAdmin && (
                      <Button
                        type="button"
                        variant="danger"
                        onClick={() => handleDelete(service._id, service.name)}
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

export default Services;
