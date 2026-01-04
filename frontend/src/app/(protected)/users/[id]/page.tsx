"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Employee } from "@/types/employee";
import { API_BASE_URL } from "@/config";
import { avatar, icon } from "@/utils/assetLoader";
import { formatDate } from "@/utils/formatDate";

export default function UserPage() {
  const params = useParams();
  const id = params?.id as string;
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${API_BASE_URL}/users/${id}`);
        if (!res.ok) {
          throw new Error("Employee not found");
        }
        const data = await res.json();
        setEmployee(data);
      } catch (error) {
        setError(error instanceof Error ? error.message : String(error));
      } finally {
        setLoading(false);
      }
    };

    fetchEmployee();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!employee) return <div>Employee not found</div>;

  const {
    isRemoteWork,
    building,
    room,
    phone,
    citizenship,
    cnumber,
    date_birth,
    department,
    desk_number,
    email,
    first_name,
    last_name,
    first_native_name,
    last_native_name,
    middle_native_name,
    skype,
    user_avatar,
    visa: [{ issuing_country, start_date, end_date, type }],
    manager,
  } = employee;

  return (
    <div className="main user-details">
      <div className="center user-details-center">
        <article className="user">
          <section className="avatar">
            <div
              className={`user-details-avatar-wrapper${
                isRemoteWork ? " remote" : ""
              }`}
            >
              <img
                src={avatar(user_avatar)}
                alt={first_name}
                className="img avatar-img"
              />
            </div>

            <div className="username">
              <h2 className="title">
                {first_name} {last_name}
              </h2>
              <h4 className="subtitle">
                {first_native_name} {middle_native_name} {last_native_name}
              </h4>
            </div>

            <button className="btn copy-link">
              <img src={icon("copy.svg")} alt="icon" />
              <span className="text">Copy link</span>
            </button>

            <button className="btn edit">
              <img src={icon("edit.svg")} alt="icon" />
              <span className="text">Edit</span>
            </button>
          </section>

          <section className="info">
            <div className="info-section general-info">
              <h3 className="info-section-title">General info</h3>

              <div className="info-section-container">
                <div className="row">
                  <div className="field">
                    <img src={icon("briefcase.svg")} className="field-icon" />
                    <span className="field-name">Department</span>
                  </div>
                  <div className="value">{department}</div>
                </div>

                <div className="row">
                  <div className="field">
                    <img src={icon("building.svg")} className="field-icon" />
                    <span className="field-name">Building</span>
                  </div>
                  <div className="value">{building}</div>
                </div>

                <div className="row">
                  <div className="field">
                    <img src={icon("door.svg")} className="field-icon" />
                    <span className="field-name">Room</span>
                  </div>
                  <div className="value">{room}</div>
                </div>

                <div className="row">
                  <div className="field">
                    <img src={icon("hash.svg")} className="field-icon" />
                    <span className="field-name">Desk number</span>
                  </div>
                  <div className="value">{desk_number}</div>
                </div>

                <div className="row">
                  <div className="field">
                    <img src={icon("calendar.svg")} className="field-icon" />
                    <span className="field-name">Date of birth</span>
                  </div>
                  <div className="value">{formatDate(date_birth)}</div>
                </div>

                {manager && (
                  <div className="row">
                    <div className="field">
                      <img src={icon("user.svg")} className="field-icon" />
                      <span className="field-name">Manager</span>
                    </div>
                    <Link
                      href={`/users/${manager.id}`}
                      className="value blue-text"
                    >
                      John Snow
                    </Link>
                  </div>
                )}
              </div>
            </div>

            <div className="info-section contacts">
              <h3 className="info-section-title">Contacts</h3>

              <div className="info-section-container">
                <div className="row">
                  <div className="field">
                    <img src={icon("phone.svg")} className="field-icon" />
                    <span className="field-name">Mobile phone</span>
                  </div>
                  <div className="value blue-text">{phone}</div>
                </div>

                <div className="row">
                  <div className="field">
                    <img src={icon("email.svg")} className="field-icon" />
                    <span className="field-name">Email</span>
                  </div>
                  <div className="value blue-text">{email}</div>
                </div>

                <div className="row">
                  <div className="field">
                    <img src={icon("skype.svg")} className="field-icon" />
                    <span className="field-name">Skype</span>
                  </div>
                  <div className="value blue-text">{skype}</div>
                </div>

                <div className="row">
                  <div className="field">
                    <img src={icon("c-number.svg")} className="field-icon" />
                    <span className="field-name">C-Number</span>
                  </div>
                  <div className="value">{cnumber}</div>
                </div>
              </div>
            </div>

            <div className="info-section travel-info">
              <h3 className="info-section-title">Travel info</h3>

              <div className="info-section-container">
                <div className="row">
                  <div className="field">
                    <img src={icon("globe.svg")} className="field-icon" />
                    <span className="field-name">Citizenship</span>
                  </div>
                  <div className="value">{citizenship}</div>
                </div>

                <div className="row">
                  <div className="field">
                    <img src={icon("visa.svg")} className="field-icon" />
                    <span className="field-name">Visa 1</span>
                  </div>
                  <div className="value">
                    {type} ({issuing_country})
                  </div>
                </div>

                <div className="row">
                  <div className="field">
                    <img src={icon("calendar.svg")} className="field-icon" />
                    <span className="field-name">
                      Visa 1 validity period (expired)
                    </span>
                  </div>
                  <div className="value">
                    {formatDate(start_date)} – {formatDate(end_date)}
                  </div>
                </div>

                <div className="row">
                  <div className="field">
                    <img src={icon("visa.svg")} className="field-icon" />
                    <span className="field-name">Visa 2</span>
                  </div>
                  <div className="value">National visa type C (Country)</div>
                </div>

                <div className="row">
                  <div className="field">
                    <img src={icon("calendar.svg")} className="field-icon" />
                    <span className="field-name">Visa 2 validity period</span>
                  </div>
                  <div className="value">10 May 2024 – 09 May 2025</div>
                </div>
              </div>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
