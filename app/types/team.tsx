export interface MemberMetrics {
    assigned: number;     // total open/active tickets
    critical: number;     // critical tickets assigned
    aging: number;        // tickets updated > 7d
    prWaiting: number;    // PRs waiting review
    loadIndex: number;    // weighted: 3*critical + 2*high + 1*medium (approx)
  }
  
  export interface Member {
    id: string;
    name: string;
    avatar?: string;      // optional; placeholder initials if absent
    metrics: MemberMetrics;
  }
  
  export interface TeamMetrics {
    open: number;
    critical: number;
    slaBreaches: number;
    aging: number;
    prWaiting: number;
    prP95: number;        // hours (95th percentile)
    incidents7d: number;
    riskScore: number;    // computed, used for RAG
  }
  
  export interface Team {
    id: string;
    name: string;
    capacity: number;     // active members headcount (for simple “commitment ratio” ideas later)
    members: Member[];
    metrics: TeamMetrics;
  }
  