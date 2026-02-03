import { useEffect, useState } from "react";
import api from "../services/api";
import AttendanceForm from "../components/AttendanceForm";
import AttendanceTable from "../components/AttendanceTable";
import "../styles/Attendance.css";

const Attendance = () => {
  const [employees, setEmployees] = useState([]);
  const [records, setRecords] = useState([]);
  const [selectedId, setSelectedId] = useState("");

  const fetchAttendance = async (empId) => {
    if (!empId) return;
    const res = await api.get(`/attendance/${empId}`);
    setRecords(res.data);
  };

  useEffect(() => {
    api.get("/employees").then((res) => setEmployees(res.data));
  }, []);

  useEffect(() => {
    if (!selectedId) {
      setRecords([]);
      return;
    }
    fetchAttendance(selectedId);
  }, [selectedId]);

  return (
    <div className="attendance-container">
      <h2>Attendance</h2>

      <AttendanceForm
        employees={employees}
        selectedId={selectedId}
        setSelectedId={setSelectedId}
        onMarked={() => fetchAttendance(selectedId)} // 🔥 key
      />

      <AttendanceTable records={records} selectedId={selectedId} />
    </div>
  );
};

export default Attendance;
