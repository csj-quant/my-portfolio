import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { addLog, getLogsForDate } from "../firebase/logsApi";
import { addComment, getComments } from "../firebase/commentsApi";
import { addLike, getLikes } from "../firebase/likesApi";
import { addTag, getTags } from "../firebase/tagsApi";

import CalendarFull from "../components/CalendarFull";
import "../styles/logs.css";

export default function Logs() {
  const { user } = useAuth();

  const [selectedDate, setSelectedDate] = useState("2025-12-02");
  const [tags, setTags] = useState([]);
  const [selectedTag, setSelectedTag] = useState(null);

  const [logs, setLogs] = useState([]);
  const [comments, setComments] = useState({});
  const [likes, setLikes] = useState({});

  const [newLogMsg, setNewLogMsg] = useState("");
  const [newLogTag, setNewLogTag] = useState("");

  // --------------------------
  // INITIAL LOAD OF TAGS
  // --------------------------
  useEffect(() => {
    async function loadTags() {
      setTags(await getTags());
    }
    loadTags();
  }, []);

  // --------------------------
  // LOAD LOGS WHEN DATE CHANGES
  // --------------------------
  useEffect(() => {
    async function loadLogs() {
      const data = await getLogsForDate(selectedDate);
      setLogs(data);

      // load likes & comments for each log
      const likeMap = {};
      const commentMap = {};

      for (const log of data) {
        likeMap[log.id] = await getLikes(log.id);
        commentMap[log.id] = await getComments(log.id);
      }

      setLikes(likeMap);
      setComments(commentMap);
    }
    loadLogs();
  }, [selectedDate]);

  // --------------------------
  // ADMIN: ADD NEW LOG
  // --------------------------
  async function handleAddLog() {
    if (!newLogMsg || !newLogTag) return;

    // add new tag automatically if not exists
    if (!tags.includes(newLogTag)) {
      await addTag(newLogTag);
      setTags([...tags, newLogTag]);
    }

    await addLog({
      message: newLogMsg,
      tag: newLogTag,
      date: selectedDate,
      uid: user.uid,
    });

    setNewLogMsg("");
    setNewLogTag("");
    setSelectedTag(null);

    // reload logs
    const data = await getLogsForDate(selectedDate);
    setLogs(data);
  }

  // --------------------------
  // VISITOR LIKE
  // --------------------------
  async function handleLike(logId) {
    await addLike(logId, user.username);
    setLikes({
      ...likes,
      [logId]: likes[logId] + 1
    });
  }

  // --------------------------
  // VISITOR COMMENT
  // --------------------------
  async function handleAddComment(logId, text) {
    if (!text) return;
    await addComment({
      logId,
      message: text,
      user: user.username,
    });

    setComments({
      ...comments,
      [logId]: [
        ...(comments[logId] || []),
        { message: text, user: user.username }
      ]
    });
  }

  return (
    <div className="logs-container">

      {/* LEFT SIDEBAR */}
      <div className="logs-sidebar">
        <h2 className="logs-title">Daily Logs</h2>

        <CalendarFull onSelectDate={setSelectedDate} />

        <h3 className="tag-title">Tags</h3>
        <div className="tag-list">
          {tags.map(tag => (
            <div
              key={tag}
              className={`tag-item-sidebar ${selectedTag === tag ? "active" : ""}`}
              onClick={() => setSelectedTag(tag)}
            >
              #{tag}
            </div>
          ))}
          <div
            className={`tag-item-sidebar ${selectedTag === null ? "active" : ""}`}
            onClick={() => setSelectedTag(null)}
          >
            show all
          </div>
        </div>
      </div>

      {/* RIGHT MAIN CONTENT */}
      <div className="logs-content">

        {/* ADMIN ONLY EDITOR */}
        {user?.isAdmin && (
          <div className="new-log-box">
            <h3>Add New Log</h3>
            <textarea
              placeholder="Write what you did today..."
              value={newLogMsg}
              onChange={(e) => setNewLogMsg(e.target.value)}
            />
            <input
              type="text"
              placeholder="tag (ex: cp, a, gym)"
              value={newLogTag}
              onChange={(e) => setNewLogTag(e.target.value)}
            />

            <button onClick={handleAddLog}>Add Log</button>
          </div>
        )}

        {/* DISPLAY LOGS */}
        {logs
          .filter(log => !selectedTag || log.tag === selectedTag)
          .map(log => (
            <div key={log.id} className="log-card">

              <div className="log-header">
                <div className="log-username">{user.isAdmin ? "csj.quant" : log.username}</div>
                <div className="log-tag">#{log.tag}</div>
              </div>

              <p className="log-message">{log.message}</p>

              {/* LIKES */}
              <button className="like-btn" onClick={() => handleLike(log.id)}>
                ❤️ {likes[log.id] || 0}
              </button>

              {/* COMMENTS */}
              <div className="comments-section">
                <h4>Comments</h4>

                {comments[log.id]?.map((c, index) => (
                  <div key={index} className="comment-item">
                    <b>@{c.user}</b> — {c.message}
                  </div>
                ))}

                {/* comment input */}
                {user && (
                  <input
                    className="comment-input"
                    placeholder="Write a comment..."
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleAddComment(log.id, e.target.value);
                        e.target.value = "";
                      }
                    }}
                  />
                )}
              </div>
            </div>
          ))}

      </div>
    </div>
  );
}
