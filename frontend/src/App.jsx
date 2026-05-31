import { useEffect, useState } from "react";
import API from "./services/api";

function App() {
  const [tickets, setTickets] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const [form, setForm] = useState({
    customer_name: "",
    customer_email: "",
    subject: "",
    description: "",
  });

  const fetchTickets = async () => {
    try {
      let url = "/tickets/?";

      if (search) url += `search=${search}&`;
      if (status) url += `status=${status}`;

      const res = await API.get(url);
      setTickets(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, [search, status]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await API.post("/tickets/", form);

    setForm({
      customer_name: "",
      customer_email: "",
      subject: "",
      description: "",
    });

    fetchTickets();
  };

  const openCount = tickets.filter(
    (t) => t.status === "Open"
  ).length;

  const closedCount = tickets.filter(
    (t) => t.status === "Closed"
  ).length;

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-4xl font-bold mb-6">
        Support CRM Dashboard
      </h1>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded shadow">
          <h3>Total Tickets</h3>
          <p className="text-2xl font-bold">
            {tickets.length}
          </p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3>Open</h3>
          <p className="text-2xl font-bold">
            {openCount}
          </p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3>Closed</h3>
          <p className="text-2xl font-bold">
            {closedCount}
          </p>
        </div>
      </div>

      <div className="flex gap-4 mb-6">

        <input
          className="border p-2 rounded bg-white"
          placeholder="Search tickets..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          className="border p-2 rounded bg-white"
          value={status}
          onChange={(e) =>
            setStatus(e.target.value)
          }
        >
          <option value="">All</option>
          <option value="Open">Open</option>
          <option value="Closed">Closed</option>
        </select>

      </div>

      <div className="bg-white p-4 rounded shadow mb-6">

        <h2 className="text-xl font-bold mb-4">
          Create Ticket
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-3"
        >

          <input
            className="border p-2 rounded w-full"
            placeholder="Customer Name"
            value={form.customer_name}
            onChange={(e) =>
              setForm({
                ...form,
                customer_name: e.target.value,
              })
            }
          />

          <input
            className="border p-2 rounded w-full"
            placeholder="Email"
            value={form.customer_email}
            onChange={(e) =>
              setForm({
                ...form,
                customer_email: e.target.value,
              })
            }
          />

          <input
            className="border p-2 rounded w-full"
            placeholder="Subject"
            value={form.subject}
            onChange={(e) =>
              setForm({
                ...form,
                subject: e.target.value,
              })
            }
          />

          <textarea
            className="border p-2 rounded w-full"
            placeholder="Description"
            value={form.description}
            onChange={(e) =>
              setForm({
                ...form,
                description: e.target.value,
              })
            }
          />

          <button
            className="bg-blue-600 text-white px-4 py-2 rounded"
            type="submit"
          >
            Create Ticket
          </button>

        </form>
      </div>

      <div className="bg-white p-4 rounded shadow">

        <h2 className="text-xl font-bold mb-4">
          Tickets
        </h2>

        {tickets.map((ticket) => (
          <div
            key={ticket.ticket_id}
            className="border rounded p-4 mb-3"
          >
            <h3 className="font-bold">
              {ticket.ticket_id}
            </h3>

            <p>{ticket.customer_name}</p>
            <p>{ticket.subject}</p>

            <p>
              Status:
              <span className="font-semibold ml-2">
                {ticket.status}
              </span>
            </p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;