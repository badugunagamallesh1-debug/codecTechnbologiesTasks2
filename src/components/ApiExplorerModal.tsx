import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Send, 
  Terminal, 
  Code2, 
  Copy, 
  Check, 
  Loader2, 
  Layers, 
  Database,
  Clock,
  Sparkles
} from 'lucide-react';

interface ApiExplorerModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProjectSlug?: string;
}

interface EndpointDef {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  path: string;
  label: string;
  description: string;
  defaultBody?: string;
}

const ENDPOINTS: EndpointDef[] = [
  {
    method: 'GET',
    path: '/api/health',
    label: 'Health Check & DB Status',
    description: 'Returns server environment, MongoDB connection health, document counts, and available routes.',
  },
  {
    method: 'GET',
    path: '/api/profile',
    label: 'Fetch Engineer Profile',
    description: 'Retrieves full bio, links, location, statistics, and metadata.',
  },
  {
    method: 'GET',
    path: '/api/projects',
    label: 'List All Projects',
    description: 'Retrieves projects list. Supports query parameters ?category=Full-Stack or ?search=Node.',
  },
  {
    method: 'GET',
    path: '/api/projects/proj-1',
    label: 'Get Project by ID',
    description: 'Retrieves complete architecture breakdown, metrics, and key features for single project.',
  },
  {
    method: 'POST',
    path: '/api/projects',
    label: 'Create New Project',
    description: 'Creates and persists a new portfolio project document in MongoDB.',
    defaultBody: JSON.stringify({
      title: "RealTime IoT Telemetry Gateway",
      tagline: "High-speed MQTT to MongoDB ingestion pipeline",
      description: "Scalable ingestion engine supporting 10,000 sensors with sub-second alert rules.",
      category: "Backend",
      thumbnailUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
      technologies: ["Node.js", "Express", "MongoDB", "MQTT"],
      keyFeatures: ["Edge sensor authentication", "Sliding window aggregation"],
      metrics: [{ label: "Throughput", value: "10k writes/sec" }],
      featured: false
    }, null, 2),
  },
  {
    method: 'GET',
    path: '/api/skills',
    label: 'List Skill Matrix',
    description: 'Retrieves categorized technical skills with proficiency percentages and years of experience.',
  },
  {
    method: 'GET',
    path: '/api/experience',
    label: 'List Career History',
    description: 'Retrieves work and education milestones with achievements and tech stacks.',
  },
  {
    method: 'POST',
    path: '/api/contact',
    label: 'Submit Contact Message',
    description: 'Validates input, stores in MongoDB, and dispatches server-side notification email.',
    defaultBody: JSON.stringify({
      name: "Technical Recruiter",
      email: "recruiter@innovatetech.io",
      subject: "Staff Full-Stack Architect Opportunity",
      serviceInterest: "Full-Time Opportunity",
      budget: "$200k - $250k / Full-Time",
      timeline: "Immediate",
      message: "Hello Nagamallesh, we love your distributed systems portfolio and would like to chat!"
    }, null, 2),
  },
  {
    method: 'GET',
    path: '/api/messages',
    label: 'List Received Messages',
    description: 'Retrieves all received contact inquiries with read/reply statuses.',
  },
  {
    method: 'GET',
    path: '/api/analytics',
    label: 'Portfolio Analytics',
    description: 'Retrieves real-time page views, project click frequencies, and submission counts.',
  }
];

export const ApiExplorerModal: React.FC<ApiExplorerModalProps> = ({
  isOpen,
  onClose,
  initialProjectSlug,
}) => {
  const [selectedEndpointIndex, setSelectedEndpointIndex] = useState(0);
  const [customPath, setCustomPath] = useState('/api/health');
  const [customBody, setCustomBody] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [responseStatus, setResponseStatus] = useState<number | null>(null);
  const [responseLatency, setResponseLatency] = useState<number | null>(null);
  const [responseData, setResponseData] = useState<string | null>(null);
  const [copiedCurl, setCopiedCurl] = useState(false);

  const endpoint = ENDPOINTS[selectedEndpointIndex];

  useEffect(() => {
    if (initialProjectSlug) {
      const idx = ENDPOINTS.findIndex(e => e.path.includes('proj-1'));
      if (idx !== -1) {
        setSelectedEndpointIndex(idx);
        setCustomPath(`/api/projects/${initialProjectSlug}`);
      }
    }
  }, [initialProjectSlug]);

  useEffect(() => {
    if (endpoint) {
      setCustomPath(endpoint.path);
      setCustomBody(endpoint.defaultBody || '');
      setResponseData(null);
      setResponseStatus(null);
    }
  }, [selectedEndpointIndex]);

  const handleExecute = async () => {
    setIsLoading(true);
    const startTime = performance.now();

    try {
      const options: RequestInit = {
        method: endpoint.method,
        headers: {
          'Content-Type': 'application/json',
        },
      };

      if (['POST', 'PUT', 'PATCH'].includes(endpoint.method) && customBody.trim()) {
        options.body = customBody;
      }

      const res = await fetch(customPath, options);
      const endTime = performance.now();
      setResponseLatency(Math.round(endTime - startTime));
      setResponseStatus(res.status);

      const json = await res.json();
      setResponseData(JSON.stringify(json, null, 2));
    } catch (err) {
      const endTime = performance.now();
      setResponseLatency(Math.round(endTime - startTime));
      setResponseStatus(500);
      setResponseData(JSON.stringify({ error: (err as Error).message }, null, 2));
    } finally {
      setIsLoading(false);
    }
  };

  const getCurlString = () => {
    const origin = window.location.origin;
    if (endpoint.method === 'GET') {
      return `curl -X GET "${origin}${customPath}"`;
    }
    return `curl -X ${endpoint.method} "${origin}${customPath}" \\\n  -H "Content-Type: application/json" \\\n  -d '${customBody.replace(/'/g, "\\'")}'`;
  };

  const copyCurl = () => {
    navigator.clipboard.writeText(getCurlString());
    setCopiedCurl(true);
    setTimeout(() => setCopiedCurl(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div id="api-explorer-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md">
        <motion.div
          id="api-explorer-content"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-5xl max-h-[90vh] flex flex-col bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden text-slate-200"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900 sticky top-0 z-10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-950 border border-indigo-700 flex items-center justify-center text-indigo-400">
                <Code2 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                  <span>Interactive REST API Sandbox</span>
                </h3>
                <p className="text-xs text-slate-400">Test live backend endpoints powered by Express & MongoDB</p>
              </div>
            </div>

            <button
              id="api-explorer-close-btn"
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
              aria-label="Close API Explorer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body with 2-Column Split: Endpoints on Left, Request/Response on Right */}
          <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
            {/* Left Column: Route List */}
            <div className="lg:col-span-4 p-4 space-y-1.5 bg-slate-950/70 overflow-y-auto max-h-[300px] lg:max-h-none">
              <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider px-2 block mb-2 font-semibold">
                Available Endpoints
              </span>
              {ENDPOINTS.map((ep, idx) => {
                const isSelected = selectedEndpointIndex === idx;
                const methodColor =
                  ep.method === 'GET'
                    ? 'text-emerald-400 bg-emerald-950/60 border-emerald-800'
                    : ep.method === 'POST'
                    ? 'text-sky-400 bg-sky-950/60 border-sky-800'
                    : ep.method === 'PUT'
                    ? 'text-amber-400 bg-amber-950/60 border-amber-800'
                    : 'text-rose-400 bg-rose-950/60 border-rose-800';

                return (
                  <button
                    key={idx}
                    id={`api-route-${ep.method}-${idx}`}
                    onClick={() => setSelectedEndpointIndex(idx)}
                    className={`w-full flex items-center gap-2 p-2.5 rounded-xl text-left text-xs transition-all ${
                      isSelected
                        ? 'bg-slate-800 border border-slate-700 text-white shadow'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent'
                    }`}
                  >
                    <span className={`px-2 py-0.5 text-[10px] font-mono font-bold rounded border ${methodColor}`}>
                      {ep.method}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="font-medium text-slate-200 truncate">{ep.label}</div>
                      <div className="text-[10px] font-mono text-slate-500 truncate">{ep.path}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Execution Sandbox & Results */}
            <div className="lg:col-span-8 p-6 space-y-5 flex flex-col justify-between">
              <div className="space-y-4">
                {/* Description */}
                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300">
                  <span className="font-bold text-white block mb-0.5">{endpoint.label}</span>
                  <span className="text-slate-400">{endpoint.description}</span>
                </div>

                {/* URL Bar & Execute Trigger */}
                <div className="flex items-center gap-2">
                  <span className="px-3 py-2 text-xs font-mono font-bold rounded-lg bg-slate-900 border border-slate-800 text-sky-400">
                    {endpoint.method}
                  </span>
                  <input
                    type="text"
                    value={customPath}
                    onChange={(e) => setCustomPath(e.target.value)}
                    className="flex-1 px-3 py-2 text-xs font-mono bg-slate-900 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-sky-500"
                  />
                  <button
                    id="api-execute-btn"
                    onClick={handleExecute}
                    disabled={isLoading}
                    className="flex items-center gap-2 px-5 py-2 text-xs font-bold rounded-lg bg-sky-600 hover:bg-sky-500 text-white shadow transition-all disabled:opacity-50"
                  >
                    {isLoading ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Send className="w-3.5 h-3.5" />
                    )}
                    <span>Send</span>
                  </button>
                </div>

                {/* Request Body (if POST/PUT) */}
                {['POST', 'PUT', 'PATCH'].includes(endpoint.method) && (
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-mono uppercase text-slate-400">
                      JSON Payload Body:
                    </label>
                    <textarea
                      rows={5}
                      value={customBody}
                      onChange={(e) => setCustomBody(e.target.value)}
                      className="w-full p-3 font-mono text-xs bg-slate-900/90 border border-slate-800 rounded-xl text-sky-300 focus:outline-none focus:border-sky-500"
                    />
                  </div>
                )}

                {/* Response Pane */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
                      Live Server Response
                    </span>
                    {responseStatus !== null && (
                      <div className="flex items-center gap-3 text-xs font-mono">
                        <span className={`px-2 py-0.5 rounded font-bold ${
                          responseStatus >= 200 && responseStatus < 300
                            ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                            : 'bg-rose-950 text-rose-400 border border-rose-800'
                        }`}>
                          Status: {responseStatus}
                        </span>
                        {responseLatency !== null && (
                          <span className="text-slate-400 flex items-center gap-1">
                            <Clock className="w-3 h-3 text-slate-500" />
                            {responseLatency} ms
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 max-h-60 overflow-y-auto leading-relaxed">
                    {responseData ? (
                      <pre className="whitespace-pre-wrap">{responseData}</pre>
                    ) : (
                      <div className="text-slate-500 italic py-6 text-center">
                        Click "Send" above to execute this endpoint on the live Express server.
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Curl Output Generator */}
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <button
                  id="api-copy-curl-btn"
                  onClick={copyCurl}
                  className="flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-sky-400 transition-colors"
                >
                  {copiedCurl ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedCurl ? 'Copied Curl to Clipboard' : 'Copy cURL Command'}</span>
                </button>

                <button
                  id="api-explorer-done-btn"
                  onClick={onClose}
                  className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
