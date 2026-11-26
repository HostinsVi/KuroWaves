
import { useEffect, useState } from "react";
import { Link } from "react-router";
import Navbar from "../components/Navbar";
import { supabase } from "../lib/supabase";

import clist from "../data/charactersList.json";
import weaponsList from "../data/weaponsList.json";
import echoesList from "../data/echoesList.json";
import sonataSets from "../data/sonataSets.json";

import "../styles/pages/builder.css";

const MAX_ECHO_COST = 12;

const emptyEchoSlots = () =>
  Array.from({ length: 5 }, () => ({
    echoId: "",
    sonataId: "",
  }));

// Support both the new object format and older string arrays
const normalizeEchoSlots = (savedEchoes) => {
  return Array.from({ length: 5 }, (_, index) => {
    const saved = Array.isArray(savedEchoes)
      ? savedEchoes[index]
      : null;

    if (typeof saved === "string") {
      const echo = echoesList[saved];

      return {
        echoId: saved,
        sonataId: echo?.sonatas?.[0] || "",
      };
    }

    if (saved && typeof saved === "object") {
      const echo = echoesList[saved.echoId];
      const selectedSonata = echo?.sonatas?.includes(saved.sonataId)
        ? saved.sonataId
        : echo?.sonatas?.[0] || "";

      return {
        echoId: echo ? saved.echoId : "",
        sonataId: selectedSonata,
      };
    }

    return { echoId: "", sonataId: "" };
  });
};

const sortedEchoes = Object.entries(echoesList).sort(
  ([, a], [, b]) => b.cost - a.cost || a.name.localeCompare(b.name)
);

const Builder = () => {
  const [user, setUser] = useState(null);
  const [builds, setBuilds] = useState([]);

  const [characterId, setCharacterId] = useState("");
  const [buildName, setBuildName] = useState("");
  const [description, setDescription] = useState("");

  const [weaponId, setWeaponId] = useState("");
  const [echoSlots, setEchoSlots] = useState(emptyEchoSlots);

  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch authenticated user and their builds
  useEffect(() => {
    const fetchData = async () => {
      const { data, error: authError } = await supabase.auth.getUser();

      if (authError) {
        setError(authError.message);
        setLoading(false);
        return;
      }

      if (!data.user) {
        setLoading(false);
        return;
      }

      setUser(data.user);

      const { data: userBuilds, error: buildsError } = await supabase
        .from("builds")
        .select("*")
        .eq("user_id", data.user.id)
        .order("created_at", { ascending: false });

      if (buildsError) {
        setError(buildsError.message);
      } else {
        setBuilds(userBuilds);
      }

      setLoading(false);
    };

    fetchData();
  }, []);

  const clearMessages = () => {
    setError("");
    setSuccess("");
  };

  const resetForm = () => {
    setBuildName("");
    setCharacterId("");
    setDescription("");
    setWeaponId("");
    setEchoSlots(emptyEchoSlots());
    setEditingId(null);
  };

  const selectedCharacter = characterId
    ? clist[characterId]
    : null;

  const element = (selectedCharacter?.element || "").toLowerCase();

  // Filter weapons according to the character's weapon type
  const availableWeapons = selectedCharacter
    ? Object.entries(weaponsList).filter(
        ([, weapon]) =>
          weapon.type?.toLowerCase() ===
          selectedCharacter.weapon?.toLowerCase()
      )
    : [];

  const selectedWeapon = weaponId
    ? weaponsList[weaponId]
    : null;

  // Calculate total Echo cost
  const totalEchoCost = echoSlots.reduce(
    (total, slot) =>
      total + (echoesList[slot.echoId]?.cost || 0),
    0
  );

  // Count selected Sonata pieces
  const sonataCounts = echoSlots.reduce((counts, slot) => {
    if (slot.sonataId) {
      counts[slot.sonataId] =
        (counts[slot.sonataId] || 0) + 1;
    }

    return counts;
  }, {});

  const selectedSonatas = Object.entries(sonataCounts)
    .map(([id, count]) => ({
      id,
      count,
      sonata: sonataSets[id],
    }))
    .filter((entry) => entry.sonata);

  // Change character and clear incompatible weapon
  const handleCharacterChange = (nextCharacterId) => {
    const nextCharacter = clist[nextCharacterId];

    setCharacterId(nextCharacterId);

    if (
      !nextCharacter ||
      weaponsList[weaponId]?.type?.toLowerCase() !==
        nextCharacter.weapon?.toLowerCase()
    ) {
      setWeaponId("");
    }

    clearMessages();
  };

  // Change Echo selection
  const handleEchoChange = (index, nextEchoId) => {
    const nextEcho = echoesList[nextEchoId];

    const costWithoutCurrentSlot = echoSlots.reduce(
      (total, slot, slotIndex) =>
        slotIndex === index
          ? total
          : total + (echoesList[slot.echoId]?.cost || 0),
      0
    );

    if (
      nextEcho &&
      costWithoutCurrentSlot + nextEcho.cost > MAX_ECHO_COST
    ) {
      setError("Your Echo cost cannot exceed 12.");
      setSuccess("");
      return;
    }

    setEchoSlots((current) =>
      current.map((slot, slotIndex) =>
        slotIndex === index
          ? {
              echoId: nextEchoId,
              sonataId: nextEcho?.sonatas?.[0] || "",
            }
          : slot
      )
    );

    clearMessages();
  };

  // Change Sonata variant for an Echo
  const handleSonataChange = (index, nextSonataId) => {
    setEchoSlots((current) =>
      current.map((slot, slotIndex) =>
        slotIndex === index
          ? { ...slot, sonataId: nextSonataId }
          : slot
      )
    );

    clearMessages();
  };

  // Create or update a build
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) return;

    const trimmedName = buildName.trim();

    if (!trimmedName) {
      setError("Please enter a build name.");
      setSuccess("");
      return;
    }

    if (!characterId || !clist[characterId]) {
      setError("Please select a valid character.");
      setSuccess("");
      return;
    }

    if (totalEchoCost > MAX_ECHO_COST) {
      setError("Your Echo cost cannot exceed 12.");
      setSuccess("");
      return;
    }

    if (
      weaponId &&
      weaponsList[weaponId]?.type?.toLowerCase() !==
        selectedCharacter.weapon?.toLowerCase()
    ) {
      setError("This weapon is incompatible with the selected character.");
      setSuccess("");
      return;
    }

    setSaving(true);
    clearMessages();

    const buildData = {
      name: trimmedName,
      character_id: characterId,
      description: description.trim() || null,
      weapon_id: weaponId || null,
      echo_ids: echoSlots.map((slot) =>
        slot.echoId
          ? {
              echoId: slot.echoId,
              sonataId: slot.sonataId || null,
            }
          : null
      ),
    };

    if (editingId) {
      const { data, error: updateError } = await supabase
        .from("builds")
        .update(buildData)
        .eq("id", editingId)
        .eq("user_id", user.id)
        .select()
        .single();

      if (updateError) {
        setError(updateError.message);
      } else {
        setBuilds((current) =>
          current.map((build) =>
            build.id === editingId ? data : build
          )
        );

        resetForm();
        setSuccess("Build updated.");
      }
    } else {
      const { data, error: insertError } = await supabase
        .from("builds")
        .insert({
          ...buildData,
          user_id: user.id,
        })
        .select()
        .single();

      if (insertError) {
        setError(insertError.message);
      } else {
        setBuilds((current) => [data, ...current]);

        resetForm();
        setSuccess("Build created.");
      }
    }

    setSaving(false);
  };

  // Load a build into the editor
  const handleSelect = (build) => {
    setEditingId(build.id);
    setBuildName(build.name);
    setCharacterId(build.character_id);
    setDescription(build.description || "");
    setWeaponId(build.weapon_id || "");
    setEchoSlots(normalizeEchoSlots(build.echo_ids));

    clearMessages();
  };

  const handleNew = () => {
    resetForm();
    clearMessages();
  };

  // Delete the build being edited
  const handleDelete = async () => {
    if (!editingId || !user) return;

    const confirmed = window.confirm(
      "Delete this build? This can't be undone."
    );

    if (!confirmed) return;

    setDeletingId(editingId);
    clearMessages();

    const { error: deleteError } = await supabase
      .from("builds")
      .delete()
      .eq("id", editingId)
      .eq("user_id", user.id);

    if (deleteError) {
      setError(deleteError.message);
    } else {
      setBuilds((current) =>
        current.filter((build) => build.id !== editingId)
      );

      resetForm();
      setSuccess("Build deleted.");
    }

    setDeletingId(null);
  };

  const busy = saving || deletingId !== null;

  return (
    <div className="main-layout">
      <Navbar />

      {loading ? (
        <p className="builder-note">Loading...</p>
      ) : !user ? (
        <section className="builder-note">
          <p>You need to log in to create builds.</p>
          <Link to="/login">Go to login</Link>
        </section>
      ) : (
        <div className="builder-page">
          <header className="builder-header">
            <div>
              <h1>Build Lab</h1>
              <p>Configure your Resonators and optimize your builds.</p>
            </div>

            <button
              type="button"
              className="btn btn-ghost"
              onClick={handleNew}
              disabled={busy}
            >
              + New build
            </button>
          </header>

          <div className="builder-workspace" data-element={element}>
            {/* LEFT: SAVED BUILDS */}
            <aside className="builder-roster" aria-label="Your builds">
              {builds.length === 0 ? (
                <p className="roster-empty">
                  No builds yet. Create your first one!
                </p>
              ) : (
                <ul>
                  {builds.map((build) => {
                    const character = clist[build.character_id];

                    return (
                      <li key={build.id}>
                        <button
                          type="button"
                          className="roster-item"
                          aria-current={editingId === build.id}
                          onClick={() => handleSelect(build)}
                          disabled={busy}
                        >
                          {character ? (
                            <img
                              className="roster-avatar"
                              src={character.image}
                              alt=""
                            />
                          ) : (
                            <span className="roster-avatar" />
                          )}

                          <span className="roster-text">
                            <span className="roster-name">
                              {build.name}
                            </span>

                            <span className="roster-meta">
                              {character?.name ?? build.character_id}
                              {" · "}
                              {new Date(
                                build.created_at
                              ).toLocaleDateString()}
                            </span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </aside>

            {/* CENTER: CHARACTER PREVIEW */}
            <section
              className="builder-stage"
              aria-label="Character preview"
            >
              {selectedCharacter ? (
                <>
                  <div className="stage-title">
                    <h2>{selectedCharacter.name}</h2>
                    <p>{buildName.trim() || "Untitled build"}</p>
                  </div>

                  <img
                    className="stage-art"
                    src={selectedCharacter.image}
                    alt={selectedCharacter.name}
                  />
                </>
              ) : (
                <p className="stage-empty">
                  Choose a character to see them here.
                </p>
              )}
            </section>

            {/* RIGHT: BUILD EDITOR */}
            <section className="builder-panel">
              <h2>{editingId ? "Edit build" : "New build"}</h2>

              <form onSubmit={handleSubmit}>
                {/* BUILD INFORMATION */}
                <div className="field">
                  <label htmlFor="build-name">Build name</label>

                  <input
                    id="build-name"
                    type="text"
                    value={buildName}
                    onChange={(e) => {
                      setBuildName(e.target.value);
                      clearMessages();
                    }}
                    placeholder="My Carlotta build"
                    maxLength={60}
                    required
                  />
                </div>

                <div className="field">
                  <label htmlFor="character">Character</label>

                  <select
                    id="character"
                    value={characterId}
                    onChange={(e) =>
                      handleCharacterChange(e.target.value)
                    }
                    required
                  >
                    <option value="">Select a character</option>

                    {Object.keys(clist).map((id) => (
                      <option key={id} value={id}>
                        {clist[id].name}
                      </option>
                    ))}
                  </select>
                </div>

                {selectedCharacter && (
                  <dl className="stat-rows">
                    <div className="stat-row">
                      <dt>Element</dt>
                      <dd className="stat-element">
                        {selectedCharacter.element}
                      </dd>
                    </div>

                    <div className="stat-row">
                      <dt>Weapon Type</dt>
                      <dd>{selectedCharacter.weapon}</dd>
                    </div>

                    <div className="stat-row">
                      <dt>Rarity</dt>
                      <dd>{selectedCharacter.rarity} stars</dd>
                    </div>
                  </dl>
                )}

                <div className="field">
                  <label htmlFor="description">Notes (optional)</label>

                  <textarea
                    id="description"
                    value={description}
                    onChange={(e) => {
                      setDescription(e.target.value);
                      clearMessages();
                    }}
                    placeholder="Build notes..."
                    maxLength={500}
                    rows={3}
                  />

                  <span className="field-count">
                    {description.length}/500
                  </span>
                </div>

                {/* WEAPON SELECTOR */}
                <section className="equipment-section">
                  <div className="equipment-heading">
                    <h3>Weapon</h3>
                    <span>
                      {selectedCharacter?.weapon || "Select a character"}
                    </span>
                  </div>

                  <div className="field">
                    <label htmlFor="weapon">Equipped Weapon</label>

                    <select
                      id="weapon"
                      value={weaponId}
                      onChange={(e) => {
                        setWeaponId(e.target.value);
                        clearMessages();
                      }}
                      disabled={!selectedCharacter || availableWeapons.length === 0}
                    >
                      <option value="">No weapon selected</option>

                      {availableWeapons.map(([id, weapon]) => (
                        <option key={id} value={id}>
                          {weapon.name} · {weapon.rarity}★
                        </option>
                      ))}
                    </select>
                  </div>

                  {!selectedCharacter ? (
                    <p className="equipment-hint">
                      Select a character first.
                    </p>
                  ) : availableWeapons.length === 0 ? (
                    <p className="equipment-hint">
                      No weapons of this type are currently in the catalog.
                    </p>
                  ) : null}

                  {selectedWeapon && (
                    <div className="weapon-preview">
                      <img
                        src={selectedWeapon.image}
                        alt={selectedWeapon.name}
                      />

                      <div>
                        <h4>{selectedWeapon.name}</h4>

                        <span className="weapon-rarity">
                          {"★".repeat(selectedWeapon.rarity)}
                        </span>

                        <p>
                          Base ATK: {selectedWeapon.baseATK}
                        </p>

                        <p>
                          {selectedWeapon.subStat}:{" "}
                          {selectedWeapon.subStatValue}%
                        </p>
                      </div>
                    </div>
                  )}
                </section>

                {/* ECHO SELECTOR */}
                <section className="equipment-section">
                  <div className="equipment-heading">
                    <h3>Echoes</h3>

                    <span
                      className={
                        totalEchoCost > MAX_ECHO_COST
                          ? "cost-over"
                          : ""
                      }
                    >
                      Cost {totalEchoCost}/{MAX_ECHO_COST}
                    </span>
                  </div>

                  <div className="echo-cost-track">
                    <div
                      className={
                        totalEchoCost > MAX_ECHO_COST
                          ? "echo-cost-fill cost-over"
                          : "echo-cost-fill"
                      }
                      style={{
                        width: `${Math.min(
                          (totalEchoCost / MAX_ECHO_COST) * 100,
                          100
                        )}%`,
                      }}
                    />
                  </div>

                  <div className="echo-slots">
                    {echoSlots.map((slot, index) => {
                      const selectedEcho = echoesList[slot.echoId];

                      const costWithoutCurrentSlot = echoSlots.reduce(
                        (total, currentSlot, slotIndex) =>
                          slotIndex === index
                            ? total
                            : total +
                              (echoesList[currentSlot.echoId]?.cost || 0),
                        0
                      );

                      return (
                        <div className="echo-slot" key={index}>
                          <div className="echo-slot-heading">
                            <span>Echo {index + 1}</span>

                            <span>
                              {selectedEcho
                                ? `Cost ${selectedEcho.cost}`
                                : "EMPTY"}
                            </span>
                          </div>

                          <div className="field">
                            <select
                              aria-label={`Echo slot ${index + 1}`}
                              value={slot.echoId}
                              onChange={(e) =>
                                handleEchoChange(index, e.target.value)
                              }
                            >
                              <option value="">Empty slot</option>

                              {sortedEchoes.map(([id, echo]) => (
                                <option
                                  key={id}
                                  value={id}
                                  disabled={
                                    costWithoutCurrentSlot + echo.cost >
                                    MAX_ECHO_COST
                                  }
                                >
                                  {echo.name} · Cost {echo.cost}
                                </option>
                              ))}
                            </select>
                          </div>

                          {selectedEcho && (
                            <div className="echo-slot-preview">
                              <img
                                src={selectedEcho.image}
                                alt={selectedEcho.name}
                              />

                              <div>
                                <strong>{selectedEcho.name}</strong>
                                <span>Cost {selectedEcho.cost}</span>
                              </div>
                            </div>
                          )}

                          {selectedEcho?.sonatas?.length > 1 && (
                            <div className="field echo-sonata-field">
                              <label htmlFor={`sonata-${index}`}>
                                Sonata Set
                              </label>

                              <select
                                id={`sonata-${index}`}
                                value={slot.sonataId}
                                onChange={(e) =>
                                  handleSonataChange(
                                    index,
                                    e.target.value
                                  )
                                }
                              >
                                {selectedEcho.sonatas.map((sonataId) => (
                                  <option
                                    key={sonataId}
                                    value={sonataId}
                                  >
                                    {sonataSets[sonataId]?.name ||
                                      sonataId}
                                  </option>
                                ))}
                              </select>
                            </div>
                          )}

                          {selectedEcho?.sonatas?.length === 1 && (
                            <p className="echo-sonata-label">
                              Sonata:{" "}
                              {sonataSets[selectedEcho.sonatas[0]]?.name}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* SONATA SUMMARY */}
                  <div className="sonata-summary">
                    <h4>Sonata Effects</h4>

                    {selectedSonatas.length === 0 ? (
                      <p className="equipment-hint">
                        Equip Echoes to see your Sonata combinations.
                      </p>
                    ) : (
                      <div className="sonata-list">
                        {selectedSonatas.map(
                          ({ id, count, sonata }) => {
                            const bonus2 = sonata.bonuses?.["2pc"];
                            const bonus5 = sonata.bonuses?.["5pc"];

                            return (
                              <div
                                className="sonata-item"
                                key={id}
                                style={{
                                  "--sonata-color": sonata.color,
                                }}
                              >
                                <div className="sonata-item-header">
                                  <img
                                    src={sonata.image}
                                    alt=""
                                  />

                                  <div>
                                    <strong>{sonata.name}</strong>
                                    <span>{count}/5 pieces</span>
                                  </div>

                                  <span
                                    className={
                                      count >= 2
                                        ? "sonata-active"
                                        : "sonata-inactive"
                                    }
                                  >
                                    {count >= 2 ? "ACTIVE" : "INACTIVE"}
                                  </span>
                                </div>

                                {bonus2 && (
                                  <p className={count >= 2 ? "bonus-active" : ""}>
                                    <strong>2-PC:</strong> {bonus2}
                                  </p>
                                )}

                                {bonus5 && (
                                  <p className={count >= 5 ? "bonus-active" : ""}>
                                    <strong>5-PC:</strong> {bonus5}
                                  </p>
                                )}

                                {!bonus2 && !bonus5 && (
                                  <p className="equipment-hint">
                                    Bonus details unavailable in catalog.
                                  </p>
                                )}
                              </div>
                            );
                          }
                        )}
                      </div>
                    )}
                  </div>
                </section>

                {/* FORM ACTIONS */}
                <div className="form-actions">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={busy}
                  >
                    {saving
                      ? "Saving..."
                      : editingId
                        ? "Save changes"
                        : "Create build"}
                  </button>

                  {editingId && (
                    <>
                      <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={handleNew}
                        disabled={busy}
                      >
                        Cancel
                      </button>

                      <button
                        type="button"
                        className="btn btn-danger"
                        onClick={handleDelete}
                        disabled={busy}
                      >
                        {deletingId ? "Deleting..." : "Delete"}
                      </button>
                    </>
                  )}
                </div>
              </form>

               <div aria-live="polite">
                {error && <p className="error-message">{error}</p>}
                {success && <p className="success-message">{success}</p>}
              </div>
            </section>
          </div>
        </div>
      )}
    </div>
  );
};

export default Builder;
