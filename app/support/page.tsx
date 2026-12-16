"use client";

import {
  CheckCircle,
  XCircle,
  Home,
} from "lucide-react";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import ImageGallery from "@/components/ImgGallery/ImgGallery";
import Image from "next/image";

/* ================= TYPES ================= */
type ScholarshipType = {
  id: number;
  title: string;
  description: string;
  image: string;
  created_at: string;
};

type GalleryItem = {
  src: string;
  date: string;
  alt: string;
  title: string;
  academicYear: string;
};

/* ================= PAGE ================= */
export default function StudentSupportPage() {
  const [scholarships, setScholarships] = useState<GalleryItem[]>([]);
  const [requests, setRequests] = useState<any[]>([]);

  const [query, setQuery] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const [selectedYear, setSelectedYear] = useState(getCurrentAcademicYear());
  const [selectedMonth, setSelectedMonth] = useState("All");

  /* ================= HELPERS ================= */
  function getCurrentAcademicYear() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    return month >= 7 ? `${year}-${year + 1}` : `${year - 1}-${year}`;
  }

  /* ================= FETCH SCHOLARSHIPS ================= */
  useEffect(() => {
    const fetchScholarships = async () => {
      try {
        const res = await fetch("https://egerconnectbackend.onrender.com/api/posts/support-requests/");
        const data: ScholarshipType[] = await res.json();

        const formatted: GalleryItem[] = data.map((item) => {
          const dateObj = new Date(item.created_at);
          const year = dateObj.getFullYear();
          const month = dateObj.getMonth();
          const academicYear =
            month >= 7 ? `${year}-${year + 1}` : `${year - 1}-${year}`;

          return {
            src: item.image,
            date: dateObj.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            }),
            alt: item.title,
            title: item.title,
            academicYear,
          };
        });

        setScholarships(formatted);
      } catch (err) {
        console.error(err);
      }
    };

    fetchScholarships();
  }, []);

  /* ================= FETCH REQUESTS ================= */
  useEffect(() => {
    const fetchRequests = async () => {
      const token = localStorage.getItem("authToken");
      if (!token) return;

      try {
        const res = await fetch(
          "http://127.0.0.1:8000/api/posts/support-requests/",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        const data = await res.json();
        setRequests(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchRequests();
  }, []);

  /* ================= DEBOUNCE SEARCH ================= */
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchTerm(query);
      setShowSuggestions(query.length > 0);
    }, 250);

    return () => clearTimeout(timer);
  }, [query]);

  /* ================= FILTERS ================= */
  const years = useMemo(() => {
    const unique = Array.from(
      new Set(scholarships.map((s) => s.academicYear))
    ).sort().reverse();

    return ["All", ...unique];
  }, [scholarships]);

  const filteredScholarships = useMemo(() => {
    return scholarships.filter((item) => {
      const matchesQuery =
        item.title.toLowerCase().includes(query.toLowerCase());

      const matchesYear =
        selectedYear === "All" || item.academicYear === selectedYear;

      return matchesQuery && matchesYear;
    });
  }, [scholarships, query, selectedYear]);

  /* ================= SUGGESTIONS ================= */
  const suggestions = useMemo(() => {
    if (!searchTerm) return [];

    return scholarships
      .filter((item) =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .slice(0, 5);
  }, [scholarships, searchTerm]);

  /* ================= STATUS UI ================= */
  const getStatusUI = (status: string) => {
    if (status === "accepted") {
      return {
        icon: <CheckCircle className="text-green-600" size={20} />,
        bg: "bg-green-100",
        text: "text-green-700",
        label: "Reviewed",
      };
    }

    if (status === "declined") {
      return {
        icon: <XCircle className="text-red-600" size={20} />,
        bg: "bg-red-100",
        text: "text-red-700",
        label: "Rejected",
      };
    }

    return {
      icon: <Home className="text-blue-600" size={20} />,
      bg: "bg-blue-100",
      text: "text-blue-700",
      label: "Pending",
    };
  };

  /* ================= UI ================= */
  return (
    <section className="w-full min-h-screen bg-white py-8">
      <div className="max-w-6xl mx-auto px-4 space-y-16">

        {/* HEADER */}
        <div>
          <h1 className="text-2xl font-semibold">
            Scholarships & Support
          </h1>
          <p className="text-sm text-gray-500">
            Financial aid and student assistance platform
          </p>
        </div>

        {/* ================= SEARCH + FILTERS ================= */}
        <div className="flex flex-col sm:flex-row gap-3 relative">

          <div className="flex-1 relative">
            <input
              className="border px-3 py-2 rounded-md w-full"
              placeholder="Search scholarships (e.g. EUASA bursary, fees help...)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />

            {/* SUGGESTIONS DROPDOWN */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute z-50 bg-white border w-full mt-1 rounded-md shadow-md">
                {suggestions.map((item) => (
                  <div
                    key={item.title}
                    className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm flex justify-between"
                    onClick={() => {
                      setQuery(item.title);
                      setShowSuggestions(false);
                    }}
                  >
                    <span>{item.title}</span>
                    <span className="text-xs text-gray-400">
                      {item.date}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <select
            className="border px-3 py-2 rounded-md"
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
          >
            {years.map((y, i) => (
              <option key={i} value={y}>{y}</option>
            ))}
          </select>

        </div>

        {/* SCHOLARSHIPS */}
        <ImageGallery items={filteredScholarships} />

        {/* SUPPORT FORM + IMAGE (RESTORED STYLE) */}
        <div className="relative max-w-2xl">
          <div className="relative z-10 space-y-4">
            <h2 className="text-lg font-semibold">
              Having trouble with fees or accommodation?
            </h2>

            <p className="text-sm text-gray-600">
              Submit a support request and admin will review it.
            </p>

            <Link
              href="/support/form"
              className="inline-block bg-red-500 text-white px-5 py-2 rounded-md text-sm"
            >
              Fill Support Form
            </Link>
          </div>

          {/* RESTORED SIDE IMAGE */}
          <Image
            src="/slantrectangle.png"
            alt=""
            width={140}
            height={20}
            className="absolute bottom-6 left-0 z-0 pointer-events-none"
          />
        </div>

        {/* ================= SUPPORT REQUESTS ================= */}
        {requests.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">
              Your Support Requests
            </h3>

            {requests.map((req) => {
              const ui = getStatusUI(req.status);

              return (
                <div
                  key={req.id}
                  className="flex items-center gap-4 p-4 border border-gray-200 rounded-md + shadow-sm"
                >
                  <div className={`w-10 h-10 flex items-center justify-center rounded-full ${ui.bg}`}>
                    {ui.icon}
                  </div>

                  <div className="flex-1">
                    <p className="font-semibold">
                      {req.type_of_need}
                    </p>

                    <p className="text-xs text-gray-500">
                      {new Date(req.created_at).toDateString()}
                    </p>

                    <span className={`text-xs font-semibold ${ui.text}`}>
                      {ui.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
}