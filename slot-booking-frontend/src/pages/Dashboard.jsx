import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";
import Card from "../components/Card";
import { theme } from "../styles/theme";

/**
 * Dashboard: welcome card, quick stats (total services, slots, bookings), and quick links.
 * Stats fetched from API; admin vs client copy. All inline styles.
 */
const Dashboard = () => {
  const { user, isAdmin } = useAuth();
  const [stats, setStats] = useState({
    services: 0,
    slots: 0,
    bookings: 0,
    loading: true,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [servicesRes, slotsRes, bookingsRes] = await Promise.all([
          api.get("/services"),
          api.get("/slots"),
          api.get("/bookings"),
        ]);
        setStats({
          services: servicesRes.data?.length ?? 0,
          slots: slotsRes.data?.length ?? 0,
          bookings: bookingsRes.data?.length ?? 0,
          loading: false,
        });
      } catch {
        setStats((s) => ({ ...s, loading: false }));
      }
    };
    fetchStats();
  }, []);

  const pageStyle = {
    ...theme.page,
    fontFamily: theme.font.family,
  };

  const containerStyle = {
    ...theme.container,
  };

  const welcomeStyle = {
    fontFamily: theme.font.family,
    fontSize: window.innerWidth < 768 ? theme.font.size.xl : theme.font.size.xxl,
    fontWeight: theme.font.weight.bold,
    color: theme.colors.text,
    margin: "0 0 16px 0",
  };

  const subtitleStyle = {
    fontFamily: theme.font.family,
    fontSize: theme.font.size.base,
    color: theme.colors.textMuted,
    margin: "0 0 32px 0",
    lineHeight: 1.5,
  };

  const statsWrapStyle = {
    display: "flex",
    flexWrap: "wrap",
    gap: theme.spacing.md,
    marginBottom: 32,
  };

  const statCardStyle = {
    ...theme.card,
    minWidth: 120,
    flex: "1 1 140px",
    textAlign: "center",
  };

  const statValueStyle = {
    fontFamily: theme.font.family,
    fontSize: 28,
    fontWeight: theme.font.weight.bold,
    color: theme.colors.primary,
    margin: "0 0 4px 0",
  };

  const statLabelStyle = {
    fontFamily: theme.font.family,
    fontSize: theme.font.size.sm,
    color: theme.colors.textMuted,
    margin: 0,
  };

  const cardsWrapStyle = {
    display: "flex",
    flexWrap: "wrap",
    gap: theme.spacing.md,
  };

  const linkCardStyle = {
    flex: "1 1 200px",
    minWidth: 200,
    textDecoration: "none",
    color: "inherit",
    display: "block",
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
  };

  return (
    <div style={pageStyle}>
      <Navbar />
      <div style={containerStyle}>
        <h1 style={welcomeStyle}>Welcome, {user?.name}</h1>
        <p style={subtitleStyle}>
          {isAdmin
            ? "Manage services, slots, and view all bookings from the menu above."
            : "Browse services and slots, then book your preferred time from the Bookings page."}
        </p>

        {/* Quick stats */}
        <div style={statsWrapStyle}>
          {stats.loading ? (
            <div style={{ ...statCardStyle, color: theme.colors.textMuted }}>
              Loading stats...
            </div>
          ) : (
            <>
              <div style={statCardStyle}>
                <p style={statValueStyle}>{stats.services}</p>
                <p style={statLabelStyle}>Services</p>
              </div>
              <div style={statCardStyle}>
                <p style={statValueStyle}>{stats.slots}</p>
                <p style={statLabelStyle}>Slots</p>
              </div>
              <div style={statCardStyle}>
                <p style={statValueStyle}>{stats.bookings}</p>
                <p style={statLabelStyle}>{isAdmin ? "All Bookings" : "Your Bookings"}</p>
              </div>
            </>
          )}
        </div>

        {/* Quick links */}
        <div style={cardsWrapStyle}>
          <Link to="/services" style={linkCardStyle}>
            <Card hoverable>
              <h3 style={cardTitleStyle}>Services</h3>
              <p style={cardDescStyle}>View available services</p>
            </Card>
          </Link>
          <Link to="/slots" style={linkCardStyle}>
            <Card hoverable>
              <h3 style={cardTitleStyle}>Slots</h3>
              <p style={cardDescStyle}>View available time slots</p>
            </Card>
          </Link>
          <Link to="/bookings" style={linkCardStyle}>
            <Card hoverable>
              <h3 style={cardTitleStyle}>Bookings</h3>
              <p style={cardDescStyle}>
                {isAdmin ? "View all bookings" : "View and create bookings"}
              </p>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
