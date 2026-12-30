export const systemDesignBook = {
  "id": "system-design",
  "title": "System Design",
  "author": "Engineering Handbook",
  "language": "en",
  "description": "A practical handbook for understanding, designing and operating reliable software systems.",
  "category": "Handbooks",
  "sourceFilename": "System_Design_Engineering_Handbook_Physical_Writing.html",
  "sourceFormat": "text/html",
  "renderingStrategy": "structured",
  "folios": [
    {
      "id": "system-design-cover",
      "order": 0,
      "title": "System Design",
      "kind": "cover",
      "partNumber": null,
      "topicNumber": null,
      "category": "ENGINEERING HANDBOOK",
      "safeHtml": "\n<div class=\"sd-cover-art\">\n  <div class=\"sd-cover-topline\"><span>ENGINEERING LIBRARY · VOLUME 01</span><span>FIELD GUIDE / 2026</span></div>\n  <div class=\"sd-cover-main\">\n    <div class=\"sd-cover-index\">ARCHITECTURE · DISTRIBUTED SYSTEMS · PRODUCTION ENGINEERING</div>\n    <h1>System<br><em>Design</em></h1>\n    <p>A practical handbook for understanding, designing and operating reliable software systems — from a single request to globally distributed platforms.</p>\n    <div class=\"sd-cover-stats\"><span>100 TOPICS</span><span>10 PARTS</span><span>FOUNDATIONS TO PRODUCTION</span></div>\n  </div>\n  <div class=\"sd-cover-bottom\"><span>THINK IN SYSTEMS. DESIGN WITH EVIDENCE.</span><span>ENGINEERING HANDBOOK</span></div>\n</div>\n"
    },
    {
      "id": "about-this-book",
      "order": 1,
      "title": "Think in systems. Design with evidence.",
      "kind": "frontmatter",
      "partNumber": null,
      "topicNumber": null,
      "category": "HOW TO USE THIS HANDBOOK",
      "safeHtml": "<div class=\"sd-frontmatter\">\n<div class=\"overline\">ABOUT THIS BOOK</div>\n<h2>Think in systems.<br/>Design with evidence.</h2>\n<p>This handbook is organized around the engineering decisions that shape real systems. It starts with problem framing, follows the request path, examines compute and data, then moves into distributed coordination, reliability and domain case studies.</p>\n<p>Each topic page gives you a mental model, a practical way to reason about the design, a failure mode to anticipate and an exercise to apply the idea. Use it as a learning sequence, a design-review companion or a reference when preparing an architecture proposal.</p>\n<div class=\"overline\" style=\"margin-top:35px\">THE LEARNING PATH</div>\n<nav class=\"path\"><a data-go-folio=\"3\" href=\"#\"><span>01</span>System Design Foundations</a><a data-go-folio=\"14\" href=\"#\"><span>02</span>Networking and the Request Path</a><a data-go-folio=\"25\" href=\"#\"><span>03</span>API and Application Architecture</a><a data-go-folio=\"36\" href=\"#\"><span>04</span>Compute, Runtime and Infrastructure</a><a data-go-folio=\"47\" href=\"#\"><span>05</span>Data Architecture and Storage</a><a data-go-folio=\"58\" href=\"#\"><span>06</span>Caching and Performance</a><a data-go-folio=\"69\" href=\"#\"><span>07</span>Distributed Systems and Messaging</a><a data-go-folio=\"80\" href=\"#\"><span>08</span>Reliability, Security and Operations</a><a data-go-folio=\"91\" href=\"#\"><span>09</span>Domain Case Studies</a><a data-go-folio=\"102\" href=\"#\"><span>10</span>Advanced Design Practice</a></nav>\n<p><strong>How to study:</strong> Explain the concept in your own words, draw the data flow, identify the source of truth, list failure cases and justify the trade-offs. Do not move on until you can explain what happens when a component is slow, unavailable or receives the same request twice.</p>\n</div>"
    },
    {
      "id": "system-design-index",
      "order": 2,
      "title": "Book index",
      "kind": "contents",
      "partNumber": null,
      "topicNumber": null,
      "category": "CONTENTS · 100 TOPICS",
      "safeHtml": "<div class=\"sd-contents\">\n<div class=\"overline\">CONTENTS · 100 TOPICS</div>\n<h2>Book index</h2>\n<div class=\"toc-grid\"><div class=\"toc-chapter\"><h3><span>01</span>System Design Foundations</h3><ol><li><a data-go-folio=\"4\" href=\"#\">What system design actually is<em>001</em></a></li><li><a data-go-folio=\"5\" href=\"#\">Problem framing<em>002</em></a></li><li><a data-go-folio=\"6\" href=\"#\">Functional requirements<em>003</em></a></li><li><a data-go-folio=\"7\" href=\"#\">Non-functional requirements<em>004</em></a></li><li><a data-go-folio=\"8\" href=\"#\">Workload characterization<em>005</em></a></li><li><a data-go-folio=\"9\" href=\"#\">Capacity estimation<em>006</em></a></li><li><a data-go-folio=\"10\" href=\"#\">Latency and percentiles<em>007</em></a></li><li><a data-go-folio=\"11\" href=\"#\">Throughput and concurrency<em>008</em></a></li><li><a data-go-folio=\"12\" href=\"#\">Trade-off analysis<em>009</em></a></li><li><a data-go-folio=\"13\" href=\"#\">Architecture decision records<em>010</em></a></li></ol></div><div class=\"toc-chapter\"><h3><span>02</span>Networking and the Request Path</h3><ol><li><a data-go-folio=\"15\" href=\"#\">DNS resolution<em>011</em></a></li><li><a data-go-folio=\"16\" href=\"#\">TCP connection lifecycle<em>012</em></a></li><li><a data-go-folio=\"17\" href=\"#\">TLS and HTTPS<em>013</em></a></li><li><a data-go-folio=\"18\" href=\"#\">HTTP request anatomy<em>014</em></a></li><li><a data-go-folio=\"19\" href=\"#\">HTTP evolution<em>015</em></a></li><li><a data-go-folio=\"20\" href=\"#\">Reverse proxies<em>016</em></a></li><li><a data-go-folio=\"21\" href=\"#\">Load balancing<em>017</em></a></li><li><a data-go-folio=\"22\" href=\"#\">Content delivery networks<em>018</em></a></li><li><a data-go-folio=\"23\" href=\"#\">API gateway<em>019</em></a></li><li><a data-go-folio=\"24\" href=\"#\">Timeouts and retries<em>020</em></a></li></ol></div><div class=\"toc-chapter\"><h3><span>03</span>API and Application Architecture</h3><ol><li><a data-go-folio=\"26\" href=\"#\">Resource-oriented API design<em>021</em></a></li><li><a data-go-folio=\"27\" href=\"#\">Idempotency<em>022</em></a></li><li><a data-go-folio=\"28\" href=\"#\">Pagination<em>023</em></a></li><li><a data-go-folio=\"29\" href=\"#\">API versioning<em>024</em></a></li><li><a data-go-folio=\"30\" href=\"#\">Error contracts<em>025</em></a></li><li><a data-go-folio=\"31\" href=\"#\">Authentication and authorization<em>026</em></a></li><li><a data-go-folio=\"32\" href=\"#\">OAuth 2.0 and OpenID Connect<em>027</em></a></li><li><a data-go-folio=\"33\" href=\"#\">Application layering<em>028</em></a></li><li><a data-go-folio=\"34\" href=\"#\">Domain-driven design<em>029</em></a></li><li><a data-go-folio=\"35\" href=\"#\">Microservice boundaries<em>030</em></a></li></ol></div><div class=\"toc-chapter\"><h3><span>04</span>Compute, Runtime and Infrastructure</h3><ol><li><a data-go-folio=\"37\" href=\"#\">Processes and threads<em>031</em></a></li><li><a data-go-folio=\"38\" href=\"#\">Event loop and asynchronous I/O<em>032</em></a></li><li><a data-go-folio=\"39\" href=\"#\">Thread pools<em>033</em></a></li><li><a data-go-folio=\"40\" href=\"#\">Connection pools<em>034</em></a></li><li><a data-go-folio=\"41\" href=\"#\">Virtual machines and containers<em>035</em></a></li><li><a data-go-folio=\"42\" href=\"#\">Kubernetes primitives<em>036</em></a></li><li><a data-go-folio=\"43\" href=\"#\">Autoscaling<em>037</em></a></li><li><a data-go-folio=\"44\" href=\"#\">Serverless computing<em>038</em></a></li><li><a data-go-folio=\"45\" href=\"#\">Configuration and secrets<em>039</em></a></li><li><a data-go-folio=\"46\" href=\"#\">Deployment strategies<em>040</em></a></li></ol></div><div class=\"toc-chapter\"><h3><span>05</span>Data Architecture and Storage</h3><ol><li><a data-go-folio=\"48\" href=\"#\">Relational data modelling<em>041</em></a></li><li><a data-go-folio=\"49\" href=\"#\">Choosing a database<em>042</em></a></li><li><a data-go-folio=\"50\" href=\"#\">Indexes<em>043</em></a></li><li><a data-go-folio=\"51\" href=\"#\">Transactions and ACID<em>044</em></a></li><li><a data-go-folio=\"52\" href=\"#\">Isolation levels<em>045</em></a></li><li><a data-go-folio=\"53\" href=\"#\">Optimistic and pessimistic locking<em>046</em></a></li><li><a data-go-folio=\"54\" href=\"#\">Replication<em>047</em></a></li><li><a data-go-folio=\"55\" href=\"#\">Partitioning and sharding<em>048</em></a></li><li><a data-go-folio=\"56\" href=\"#\">Storage systems<em>049</em></a></li><li><a data-go-folio=\"57\" href=\"#\">Backups and recovery<em>050</em></a></li></ol></div><div class=\"toc-chapter\"><h3><span>06</span>Caching and Performance</h3><ol><li><a data-go-folio=\"59\" href=\"#\">Why caching works<em>051</em></a></li><li><a data-go-folio=\"60\" href=\"#\">Cache-aside pattern<em>052</em></a></li><li><a data-go-folio=\"61\" href=\"#\">Write-through and write-behind<em>053</em></a></li><li><a data-go-folio=\"62\" href=\"#\">Cache invalidation<em>054</em></a></li><li><a data-go-folio=\"63\" href=\"#\">Cache stampede and hot keys<em>055</em></a></li><li><a data-go-folio=\"64\" href=\"#\">Redis data structures<em>056</em></a></li><li><a data-go-folio=\"65\" href=\"#\">Cache eviction and memory<em>057</em></a></li><li><a data-go-folio=\"66\" href=\"#\">Performance profiling<em>058</em></a></li><li><a data-go-folio=\"67\" href=\"#\">Queueing and backpressure<em>059</em></a></li><li><a data-go-folio=\"68\" href=\"#\">Load testing<em>060</em></a></li></ol></div><div class=\"toc-chapter\"><h3><span>07</span>Distributed Systems and Messaging</h3><ol><li><a data-go-folio=\"70\" href=\"#\">Distributed system fundamentals<em>061</em></a></li><li><a data-go-folio=\"71\" href=\"#\">Service discovery<em>062</em></a></li><li><a data-go-folio=\"72\" href=\"#\">Synchronous communication<em>063</em></a></li><li><a data-go-folio=\"73\" href=\"#\">Asynchronous messaging<em>064</em></a></li><li><a data-go-folio=\"74\" href=\"#\">Kafka architecture<em>065</em></a></li><li><a data-go-folio=\"75\" href=\"#\">Delivery semantics<em>066</em></a></li><li><a data-go-folio=\"76\" href=\"#\">Ordering and partition keys<em>067</em></a></li><li><a data-go-folio=\"77\" href=\"#\">Event schema evolution<em>068</em></a></li><li><a data-go-folio=\"78\" href=\"#\">Outbox and saga patterns<em>069</em></a></li><li><a data-go-folio=\"79\" href=\"#\">Consistency and consensus<em>070</em></a></li></ol></div><div class=\"toc-chapter\"><h3><span>08</span>Reliability, Security and Operations</h3><ol><li><a data-go-folio=\"81\" href=\"#\">Availability and SLOs<em>071</em></a></li><li><a data-go-folio=\"82\" href=\"#\">Failure domains<em>072</em></a></li><li><a data-go-folio=\"83\" href=\"#\">Circuit breakers and bulkheads<em>073</em></a></li><li><a data-go-folio=\"84\" href=\"#\">Rate limiting<em>074</em></a></li><li><a data-go-folio=\"85\" href=\"#\">Observability: logs, metrics and traces<em>075</em></a></li><li><a data-go-folio=\"86\" href=\"#\">Incident response<em>076</em></a></li><li><a data-go-folio=\"87\" href=\"#\">Disaster recovery<em>077</em></a></li><li><a data-go-folio=\"88\" href=\"#\">Threat modelling<em>078</em></a></li><li><a data-go-folio=\"89\" href=\"#\">Data protection and privacy<em>079</em></a></li><li><a data-go-folio=\"90\" href=\"#\">Capacity incidents and overload<em>080</em></a></li></ol></div><div class=\"toc-chapter\"><h3><span>09</span>Domain Case Studies</h3><ol><li><a data-go-folio=\"92\" href=\"#\">URL shortener<em>081</em></a></li><li><a data-go-folio=\"93\" href=\"#\">News feed<em>082</em></a></li><li><a data-go-folio=\"94\" href=\"#\">Chat and messaging<em>083</em></a></li><li><a data-go-folio=\"95\" href=\"#\">Email delivery<em>084</em></a></li><li><a data-go-folio=\"96\" href=\"#\">Payment processing<em>085</em></a></li><li><a data-go-folio=\"97\" href=\"#\">Inventory and flash sale<em>086</em></a></li><li><a data-go-folio=\"98\" href=\"#\">Ride matching<em>087</em></a></li><li><a data-go-folio=\"99\" href=\"#\">Maps and geospatial search<em>088</em></a></li><li><a data-go-folio=\"100\" href=\"#\">Stock exchange order matching<em>089</em></a></li><li><a data-go-folio=\"101\" href=\"#\">Metrics and analytics platform<em>090</em></a></li></ol></div><div class=\"toc-chapter\"><h3><span>10</span>Advanced Design Practice</h3><ol><li><a data-go-folio=\"103\" href=\"#\">Multi-region architecture<em>091</em></a></li><li><a data-go-folio=\"104\" href=\"#\">Multi-tenancy<em>092</em></a></li><li><a data-go-folio=\"105\" href=\"#\">Search architecture<em>093</em></a></li><li><a data-go-folio=\"106\" href=\"#\">Recommendation systems<em>094</em></a></li><li><a data-go-folio=\"107\" href=\"#\">Big data processing<em>095</em></a></li><li><a data-go-folio=\"108\" href=\"#\">Stream processing and windows<em>096</em></a></li><li><a data-go-folio=\"109\" href=\"#\">Globally unique identifiers<em>097</em></a></li><li><a data-go-folio=\"110\" href=\"#\">Distributed rate limiting<em>098</em></a></li><li><a data-go-folio=\"111\" href=\"#\">Cost-aware architecture<em>099</em></a></li><li><a data-go-folio=\"112\" href=\"#\">Design review and evolution<em>100</em></a></li></ol></div></div>\n</div>"
    },
    {
      "id": "chapter-01",
      "order": 3,
      "title": "System Design Foundations",
      "kind": "divider",
      "partNumber": 1,
      "topicNumber": null,
      "category": "PART 01 · CHAPTER",
      "safeHtml": "\n    <div class=\"sd-chapter-divider\">\n      <div class=\"sd-chapter-overline\">PART 01 / 10</div>\n      <h1>System Design Foundations</h1>\n      <p>System design is the work of choosing components, boundaries, contracts and operating rules that satisfy a set of requirements. It is not simply drawing boxes. A useful design explains how data moves, where state lives, what can fail, and how the system changes under load.</p>\n      <div class=\"sd-chapter-count\">10 TOPICS · PAGES 001–010</div>\n    </div>\n    "
    },
    {
      "id": "topic-001",
      "order": 4,
      "title": "What system design actually is",
      "kind": "topic",
      "partNumber": 1,
      "topicNumber": 1,
      "category": "CHAPTER 01 · TOPIC 01",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 01 · TOPIC 01</div><h2>What system design actually is</h2><p class=\"lead\">System design is the work of choosing components, boundaries, contracts and operating rules that satisfy a set of requirements. It is not simply drawing boxes. A useful design explains how data moves, where state lives, what can fail, and how the system changes under load.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Begin with the user-visible capability, then trace the data and control paths that make it possible. Name each responsibility and the contract between responsibilities.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A diagram that omits ownership, failure behaviour or data consistency is incomplete.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Design a URL shortener. State its user promise, critical path, stored state and two failure cases.</p>\n</div></div>"
    },
    {
      "id": "topic-002",
      "order": 5,
      "title": "Problem framing",
      "kind": "topic",
      "partNumber": 1,
      "topicNumber": 2,
      "category": "CHAPTER 01 · TOPIC 02",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 01 · TOPIC 02</div><h2>Problem framing</h2><p class=\"lead\">A design problem is initially ambiguous. Convert it into a bounded problem by identifying actors, workflows, inputs, outputs, constraints and explicit exclusions. Separate what the system must do from what would merely be convenient.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Write a one-paragraph problem statement. List functional requirements, non-functional requirements, assumptions and out-of-scope features. Confirm ambiguous terms such as real-time, global and highly available.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Prematurely choosing Kafka, Redis or microservices hides unanswered product questions.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>For a ride-booking service, define the booking lifecycle before selecting components.</p>\n</div></div>"
    },
    {
      "id": "topic-003",
      "order": 6,
      "title": "Functional requirements",
      "kind": "topic",
      "partNumber": 1,
      "topicNumber": 3,
      "category": "CHAPTER 01 · TOPIC 03",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 01 · TOPIC 03</div><h2>Functional requirements</h2><p class=\"lead\">Functional requirements describe observable behaviours: create an order, search a catalogue, authorize a payment or notify a user. They should be testable and phrased from the perspective of an actor.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Represent important workflows as commands, queries and state transitions. Identify validation, authorization, side effects and response semantics for each operation.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A feature list without workflows misses ordering, cancellation, retries and concurrent actions.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Write acceptance criteria for creating, paying for and cancelling an order.</p>\n</div></div>"
    },
    {
      "id": "topic-004",
      "order": 7,
      "title": "Non-functional requirements",
      "kind": "topic",
      "partNumber": 1,
      "topicNumber": 4,
      "category": "CHAPTER 01 · TOPIC 04",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 01 · TOPIC 04</div><h2>Non-functional requirements</h2><p class=\"lead\">Non-functional requirements describe system qualities such as latency, availability, durability, security, privacy, throughput and operability. They are measurable only when expressed with a workload and a boundary.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Turn vague words into targets: p95 read latency, monthly availability, recovery time, recovery point and maximum data loss. Define where each measurement begins and ends.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Targets without workload assumptions are not engineering constraints; they are slogans.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Specify latency and availability targets for a customer-facing account API.</p>\n</div></div>"
    },
    {
      "id": "topic-005",
      "order": 8,
      "title": "Workload characterization",
      "kind": "topic",
      "partNumber": 1,
      "topicNumber": 5,
      "category": "CHAPTER 01 · TOPIC 05",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 01 · TOPIC 05</div><h2>Workload characterization</h2><p class=\"lead\">Workload describes how the system is used: request mix, read/write ratio, payload sizes, burstiness, geographic distribution, hot keys and daily patterns. Architecture depends on this shape.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Estimate average and peak traffic separately. Identify synchronous calls, background jobs, batch windows and traffic spikes. Use production measurements when available.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Designing for average traffic causes queue growth and overload during peaks.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Characterize a ticket-sale workload with normal traffic, launch spike and retry storm.</p>\n</div></div>"
    },
    {
      "id": "topic-006",
      "order": 9,
      "title": "Capacity estimation",
      "kind": "topic",
      "partNumber": 1,
      "topicNumber": 6,
      "category": "CHAPTER 01 · TOPIC 06",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 01 · TOPIC 06</div><h2>Capacity estimation</h2><p class=\"lead\">Capacity estimation turns product scale into approximate compute, network and storage requirements. Order-of-magnitude estimates are more useful than false precision early in design.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Estimate requests per second, data generated per day, retained bytes, bandwidth and concurrency. State assumptions and revisit estimates as the design becomes concrete.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Ignoring replication, indexes, metadata, backups and headroom underestimates capacity.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Estimate five years of event storage from daily writes and average record size.</p>\n</div></div>"
    },
    {
      "id": "topic-007",
      "order": 10,
      "title": "Latency and percentiles",
      "kind": "topic",
      "partNumber": 1,
      "topicNumber": 7,
      "category": "CHAPTER 01 · TOPIC 07",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 01 · TOPIC 07</div><h2>Latency and percentiles</h2><p class=\"lead\">Latency is the time a request takes across a defined boundary. Averages conceal slow tails; p95 and p99 reveal the experience of the slowest fraction of requests.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Break end-to-end latency into network, queueing, application, database and downstream time. Measure distributions by endpoint and dependency.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Adding component averages does not predict tail latency. Queueing and retries can dominate.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Trace a 900 ms API request and identify which spans account for its p99.</p>\n</div></div>"
    },
    {
      "id": "topic-008",
      "order": 11,
      "title": "Throughput and concurrency",
      "kind": "topic",
      "partNumber": 1,
      "topicNumber": 8,
      "category": "CHAPTER 01 · TOPIC 08",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 01 · TOPIC 08</div><h2>Throughput and concurrency</h2><p class=\"lead\">Throughput measures completed work per unit time; concurrency measures work in flight. They interact through service time, queueing and available resources.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Use Little's Law as a first approximation: in-flight work equals throughput multiplied by average time in the system. Validate with load tests and saturation metrics.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Increasing thread count does not necessarily increase throughput when the database or downstream service is saturated.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Estimate concurrent requests at 2,000 requests/second and 150 ms average latency.</p>\n</div></div>"
    },
    {
      "id": "topic-009",
      "order": 12,
      "title": "Trade-off analysis",
      "kind": "topic",
      "partNumber": 1,
      "topicNumber": 9,
      "category": "CHAPTER 01 · TOPIC 09",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 01 · TOPIC 09</div><h2>Trade-off analysis</h2><p class=\"lead\">Architecture is a set of constrained choices. Improving one quality can weaken another: consistency can cost latency, durability can cost write throughput, and isolation can increase operational overhead.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>For each important choice, record options, benefits, costs, failure modes, reversibility and the evidence that would trigger a revisit.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Treating a technology as universally best replaces reasoning with fashion.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Compare synchronous REST, asynchronous events and batch processing for order fulfilment.</p>\n</div></div>"
    },
    {
      "id": "topic-010",
      "order": 13,
      "title": "Architecture decision records",
      "kind": "topic",
      "partNumber": 1,
      "topicNumber": 10,
      "category": "CHAPTER 01 · TOPIC 10",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 01 · TOPIC 10</div><h2>Architecture decision records</h2><p class=\"lead\">An architecture decision record captures the context, decision, alternatives and consequences of a meaningful technical choice. It preserves why a system looks the way it does.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Keep records short and link them to requirements, diagrams, experiments and owners. Mark decisions as proposed, accepted, superseded or deprecated.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A decision log that records only the chosen tool is not useful to future engineers.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Write an ADR for choosing a relational database over a document database.</p>\n</div></div>"
    },
    {
      "id": "chapter-02",
      "order": 14,
      "title": "Networking and the Request Path",
      "kind": "divider",
      "partNumber": 2,
      "topicNumber": null,
      "category": "PART 02 · CHAPTER",
      "safeHtml": "\n    <div class=\"sd-chapter-divider\">\n      <div class=\"sd-chapter-overline\">PART 02 / 10</div>\n      <h1>Networking and the Request Path</h1>\n      <p>DNS maps names to records such as IP addresses. A browser may consult caches, a recursive resolver and authoritative name servers before connecting to an endpoint.</p>\n      <div class=\"sd-chapter-count\">10 TOPICS · PAGES 011–020</div>\n    </div>\n    "
    },
    {
      "id": "topic-011",
      "order": 15,
      "title": "DNS resolution",
      "kind": "topic",
      "partNumber": 2,
      "topicNumber": 1,
      "category": "CHAPTER 02 · TOPIC 01",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 02 · TOPIC 01</div><h2>DNS resolution</h2><p class=\"lead\">DNS maps names to records such as IP addresses. A browser may consult caches, a recursive resolver and authoritative name servers before connecting to an endpoint.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Understand TTL, record types, recursive versus authoritative lookup, CNAME chains and health-aware routing. DNS changes are not instantaneous because cached answers persist.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>DNS is a control-plane mechanism, not a per-request load balancer. Existing connections may continue using old addresses.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Trace a new domain lookup and explain what happens during an IP migration.</p>\n</div></div>"
    },
    {
      "id": "topic-012",
      "order": 16,
      "title": "TCP connection lifecycle",
      "kind": "topic",
      "partNumber": 2,
      "topicNumber": 2,
      "category": "CHAPTER 02 · TOPIC 02",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 02 · TOPIC 02</div><h2>TCP connection lifecycle</h2><p class=\"lead\">TCP provides a reliable, ordered byte stream between endpoints. It establishes a connection, manages sequence numbers and retransmits lost data.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Account for handshake cost, congestion control, connection reuse, keep-alive, timeouts and connection limits. TLS usually adds its own negotiation unless resumed.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Many short-lived connections increase handshake overhead and ephemeral-port pressure.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Compare opening a fresh connection for every request with a pooled connection.</p>\n</div></div>"
    },
    {
      "id": "topic-013",
      "order": 17,
      "title": "TLS and HTTPS",
      "kind": "topic",
      "partNumber": 2,
      "topicNumber": 3,
      "category": "CHAPTER 02 · TOPIC 03",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 02 · TOPIC 03</div><h2>TLS and HTTPS</h2><p class=\"lead\">TLS authenticates the server, negotiates cryptographic keys and protects traffic confidentiality and integrity. HTTPS is HTTP carried over TLS.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Validate certificates and hostnames, manage certificate rotation, use modern protocol versions and terminate TLS only at trusted boundaries.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Encryption in transit does not provide application authorization or protect compromised endpoints.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Explain what a reverse proxy must verify when terminating TLS.</p>\n</div></div>"
    },
    {
      "id": "topic-014",
      "order": 18,
      "title": "HTTP request anatomy",
      "kind": "topic",
      "partNumber": 2,
      "topicNumber": 4,
      "category": "CHAPTER 02 · TOPIC 04",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 02 · TOPIC 04</div><h2>HTTP request anatomy</h2><p class=\"lead\">An HTTP request contains a method, target, headers and optional body. The method and status code communicate semantics; headers carry metadata and negotiation rules.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Design resource paths, content types, caching headers, correlation IDs and consistent error bodies. Keep transport metadata distinct from domain data.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Putting secrets in URLs can leak them into logs, browser history and referrer data.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Design the request and response contract for retrieving an order.</p>\n</div></div>"
    },
    {
      "id": "topic-015",
      "order": 19,
      "title": "HTTP evolution",
      "kind": "topic",
      "partNumber": 2,
      "topicNumber": 5,
      "category": "CHAPTER 02 · TOPIC 05",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 02 · TOPIC 05</div><h2>HTTP evolution</h2><p class=\"lead\">HTTP/1.1 commonly uses persistent connections; HTTP/2 multiplexes streams over one connection; HTTP/3 uses QUIC over UDP to reduce transport-level head-of-line blocking.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Choose protocol support based on client, proxy and infrastructure compatibility. Measure connection setup, packet loss and concurrency rather than assuming a newer version fixes slow APIs.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Protocol upgrades cannot compensate for inefficient queries, oversized payloads or poor server-side queueing.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Explain why HTTP/2 multiplexing helps a page that loads many small resources.</p>\n</div></div>"
    },
    {
      "id": "topic-016",
      "order": 20,
      "title": "Reverse proxies",
      "kind": "topic",
      "partNumber": 2,
      "topicNumber": 6,
      "category": "CHAPTER 02 · TOPIC 06",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 02 · TOPIC 06</div><h2>Reverse proxies</h2><p class=\"lead\">A reverse proxy accepts client traffic and forwards it to backend services. It can centralize TLS termination, routing, compression, buffering and request limits.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Define trusted headers, upstream timeouts, retry policy, body-size limits and health checks. Ensure the application knows the original scheme and client address safely.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Incorrect forwarding-header trust can enable spoofing; aggressive retries can amplify outages.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Place a reverse proxy in front of three application instances and trace a request.</p>\n</div></div>"
    },
    {
      "id": "topic-017",
      "order": 21,
      "title": "Load balancing",
      "kind": "topic",
      "partNumber": 2,
      "topicNumber": 7,
      "category": "CHAPTER 02 · TOPIC 07",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 02 · TOPIC 07</div><h2>Load balancing</h2><p class=\"lead\">A load balancer distributes traffic across healthy targets. Algorithms include round robin, least connections, weighted routing and consistent hashing.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Choose L4 or L7 routing, configure health checks, draining, connection reuse and zone awareness. Understand whether session affinity is truly required.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A healthy TCP port does not guarantee a healthy application. Uneven long-lived sessions can skew load.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Design a deployment that removes an instance without interrupting active requests.</p>\n</div></div>"
    },
    {
      "id": "topic-018",
      "order": 22,
      "title": "Content delivery networks",
      "kind": "topic",
      "partNumber": 2,
      "topicNumber": 8,
      "category": "CHAPTER 02 · TOPIC 08",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 02 · TOPIC 08</div><h2>Content delivery networks</h2><p class=\"lead\">A CDN caches content near users and reduces origin load. Cache keys, TTLs, invalidation and origin shielding determine correctness and effectiveness.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Separate immutable assets from frequently changing content. Define cache-control policy, vary dimensions and purge strategy. Protect origin from cache misses and abuse.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A cache key that ignores authorization or locale can serve the wrong representation.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Choose CDN rules for versioned JavaScript assets and private account responses.</p>\n</div></div>"
    },
    {
      "id": "topic-019",
      "order": 23,
      "title": "API gateway",
      "kind": "topic",
      "partNumber": 2,
      "topicNumber": 9,
      "category": "CHAPTER 02 · TOPIC 09",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 02 · TOPIC 09</div><h2>API gateway</h2><p class=\"lead\">An API gateway is an edge entry point for routing, authentication enforcement, quotas, request shaping and protocol adaptation. It should not become the home of domain logic.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Keep policies consistent and observable. Define timeout budgets, rate-limit identity, version routing and failure responses. Avoid chaining gateways without clear ownership.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A gateway can become a bottleneck or a single point of operational failure if not deployed redundantly.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Design gateway policies for public, partner and internal APIs.</p>\n</div></div>"
    },
    {
      "id": "topic-020",
      "order": 24,
      "title": "Timeouts and retries",
      "kind": "topic",
      "partNumber": 2,
      "topicNumber": 10,
      "category": "CHAPTER 02 · TOPIC 10",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 02 · TOPIC 10</div><h2>Timeouts and retries</h2><p class=\"lead\">A timeout bounds how long a caller waits. A retry repeats an operation after a failure. Together they can improve resilience or multiply load and duplicate side effects.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Set connect, read and overall deadlines. Retry only transient failures, use exponential backoff with jitter, cap attempts and require idempotency for unsafe operations.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Retries at every layer create retry storms and consume the remaining capacity of a struggling dependency.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Set a 2-second end-to-end budget across an API and two downstream services.</p>\n</div></div>"
    },
    {
      "id": "chapter-03",
      "order": 25,
      "title": "API and Application Architecture",
      "kind": "divider",
      "partNumber": 3,
      "topicNumber": null,
      "category": "PART 03 · CHAPTER",
      "safeHtml": "\n    <div class=\"sd-chapter-divider\">\n      <div class=\"sd-chapter-overline\">PART 03 / 10</div>\n      <h1>API and Application Architecture</h1>\n      <p>A resource API models domain entities and their relationships through stable URIs and HTTP semantics. Good APIs expose business capabilities without leaking database tables.</p>\n      <div class=\"sd-chapter-count\">10 TOPICS · PAGES 021–030</div>\n    </div>\n    "
    },
    {
      "id": "topic-021",
      "order": 26,
      "title": "Resource-oriented API design",
      "kind": "topic",
      "partNumber": 3,
      "topicNumber": 1,
      "category": "CHAPTER 03 · TOPIC 01",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 03 · TOPIC 01</div><h2>Resource-oriented API design</h2><p class=\"lead\">A resource API models domain entities and their relationships through stable URIs and HTTP semantics. Good APIs expose business capabilities without leaking database tables.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Choose nouns, methods, status codes, pagination and error contracts deliberately. Keep resource identity stable and document side effects.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>CRUD-shaped endpoints can obscure workflows such as approval, settlement or cancellation.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Design APIs for an order with create, retrieve, cancel and fulfil operations.</p>\n</div></div>"
    },
    {
      "id": "topic-022",
      "order": 27,
      "title": "Idempotency",
      "kind": "topic",
      "partNumber": 3,
      "topicNumber": 2,
      "category": "CHAPTER 03 · TOPIC 02",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 03 · TOPIC 02</div><h2>Idempotency</h2><p class=\"lead\">An operation is idempotent when repeating it has the same intended effect as performing it once. This is essential when clients retry after uncertain network outcomes.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Accept an idempotency key for commands such as payment creation. Persist key, request fingerprint and outcome atomically with the business operation; define expiry and conflict behaviour.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A key stored separately from the business write can still allow duplicate effects during a crash.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Specify behaviour when the same payment request is submitted three times concurrently.</p>\n</div></div>"
    },
    {
      "id": "topic-023",
      "order": 28,
      "title": "Pagination",
      "kind": "topic",
      "partNumber": 3,
      "topicNumber": 3,
      "category": "CHAPTER 03 · TOPIC 03",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 03 · TOPIC 03</div><h2>Pagination</h2><p class=\"lead\">Pagination bounds response size and controls database work. Offset pagination is simple but can become expensive and unstable as data changes.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Use cursor pagination for large or frequently changing datasets. Encode a deterministic sort key and unique tie-breaker; validate cursor integrity.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Offset pages can skip or repeat records under concurrent inserts and deletes.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Design a stable feed API ordered by creation time and ID.</p>\n</div></div>"
    },
    {
      "id": "topic-024",
      "order": 29,
      "title": "API versioning",
      "kind": "topic",
      "partNumber": 3,
      "topicNumber": 4,
      "category": "CHAPTER 03 · TOPIC 04",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 03 · TOPIC 04</div><h2>API versioning</h2><p class=\"lead\">Versioning manages change in a contract consumed by independent clients. The goal is to evolve without surprising existing consumers.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Prefer additive compatible changes. Define deprecation windows, compatibility tests and ownership of client migration. Version only when a breaking change cannot be avoided.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A new URL version does not solve inconsistent behaviour or undocumented fields.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Plan the migration from a response field named amount to a structured money object.</p>\n</div></div>"
    },
    {
      "id": "topic-025",
      "order": 30,
      "title": "Error contracts",
      "kind": "topic",
      "partNumber": 3,
      "topicNumber": 5,
      "category": "CHAPTER 03 · TOPIC 05",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 03 · TOPIC 05</div><h2>Error contracts</h2><p class=\"lead\">An error contract makes failures actionable and predictable for clients. It should distinguish validation, authorization, conflict, throttling, dependency failure and unexpected server errors.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Return stable machine-readable codes, safe messages, correlation IDs and field-level validation details. Keep internal stack traces out of public responses.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Mapping every failure to HTTP 500 prevents clients from choosing appropriate recovery behaviour.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Define error responses for duplicate order, invalid address and unavailable inventory.</p>\n</div></div>"
    },
    {
      "id": "topic-026",
      "order": 31,
      "title": "Authentication and authorization",
      "kind": "topic",
      "partNumber": 3,
      "topicNumber": 6,
      "category": "CHAPTER 03 · TOPIC 06",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 03 · TOPIC 06</div><h2>Authentication and authorization</h2><p class=\"lead\">Authentication establishes who or what is calling. Authorization decides what that identity may do to a specific resource or action.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Use short-lived credentials, validate issuer and audience, rotate signing keys and enforce authorization near the resource boundary. Model roles and attributes explicitly.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A valid JWT is not proof that the caller may access every object referenced in the request.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Explain the difference between role-based access and object-level authorization.</p>\n</div></div>"
    },
    {
      "id": "topic-027",
      "order": 32,
      "title": "OAuth 2.0 and OpenID Connect",
      "kind": "topic",
      "partNumber": 3,
      "topicNumber": 7,
      "category": "CHAPTER 03 · TOPIC 07",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 03 · TOPIC 07</div><h2>OAuth 2.0 and OpenID Connect</h2><p class=\"lead\">OAuth 2.0 is an authorization framework for delegated access. OpenID Connect adds an identity layer. Access tokens and ID tokens serve different purposes.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Choose the correct grant for the client type, use PKCE for public clients, validate token claims and scope access narrowly. Store refresh tokens securely.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Treating an ID token as an API access token confuses identity assertions with authorization.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Describe an authorization-code flow for a browser application and backend API.</p>\n</div></div>"
    },
    {
      "id": "topic-028",
      "order": 33,
      "title": "Application layering",
      "kind": "topic",
      "partNumber": 3,
      "topicNumber": 8,
      "category": "CHAPTER 03 · TOPIC 08",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 03 · TOPIC 08</div><h2>Application layering</h2><p class=\"lead\">Layering separates delivery concerns, application orchestration, domain rules and infrastructure. The purpose is to control dependencies and keep business rules testable.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Let controllers translate transport input, application services coordinate use cases, domain objects enforce invariants and adapters handle persistence or remote calls.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A service layer that merely forwards calls adds ceremony; a domain model with no rules is an anemic model.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Trace a place-order use case through controller, application service, domain and repository.</p>\n</div></div>"
    },
    {
      "id": "topic-029",
      "order": 34,
      "title": "Domain-driven design",
      "kind": "topic",
      "partNumber": 3,
      "topicNumber": 9,
      "category": "CHAPTER 03 · TOPIC 09",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 03 · TOPIC 09</div><h2>Domain-driven design</h2><p class=\"lead\">DDD aligns software models with domain language and business boundaries. Bounded contexts isolate models that may use the same word differently.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Identify core domain, supporting subdomains, ubiquitous language, aggregates and context relationships. Let business capabilities inform service boundaries.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Splitting services by database table or technical layer creates distributed coupling.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Model policy issuance and claims handling as separate bounded contexts.</p>\n</div></div>"
    },
    {
      "id": "topic-030",
      "order": 35,
      "title": "Microservice boundaries",
      "kind": "topic",
      "partNumber": 3,
      "topicNumber": 10,
      "category": "CHAPTER 03 · TOPIC 10",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 03 · TOPIC 10</div><h2>Microservice boundaries</h2><p class=\"lead\">A microservice boundary should align with a cohesive capability and ownership of its data. Independent deployment is valuable only when teams can change services without coordinated releases.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Use domain workflows, data ownership, change frequency and team responsibility to identify boundaries. Keep cross-service contracts explicit.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Too many tiny services increase network calls, deployment burden and incident complexity.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Decide whether pricing and catalogue belong in one service or two.</p>\n</div></div>"
    },
    {
      "id": "chapter-04",
      "order": 36,
      "title": "Compute, Runtime and Infrastructure",
      "kind": "divider",
      "partNumber": 4,
      "topicNumber": null,
      "category": "PART 04 · CHAPTER",
      "safeHtml": "\n    <div class=\"sd-chapter-divider\">\n      <div class=\"sd-chapter-overline\">PART 04 / 10</div>\n      <h1>Compute, Runtime and Infrastructure</h1>\n      <p>A process owns an address space and resources; threads execute within a process and share its memory. Concurrency introduces coordination and visibility concerns.</p>\n      <div class=\"sd-chapter-count\">10 TOPICS · PAGES 031–040</div>\n    </div>\n    "
    },
    {
      "id": "topic-031",
      "order": 37,
      "title": "Processes and threads",
      "kind": "topic",
      "partNumber": 4,
      "topicNumber": 1,
      "category": "CHAPTER 04 · TOPIC 01",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 04 · TOPIC 01</div><h2>Processes and threads</h2><p class=\"lead\">A process owns an address space and resources; threads execute within a process and share its memory. Concurrency introduces coordination and visibility concerns.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Understand isolation, context switching, thread stacks, synchronization and blocking. Select concurrency models based on workload and runtime constraints.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>More threads can increase memory use and contention without increasing useful throughput.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Explain why a blocking database call occupies a request thread.</p>\n</div></div>"
    },
    {
      "id": "topic-032",
      "order": 38,
      "title": "Event loop and asynchronous I/O",
      "kind": "topic",
      "partNumber": 4,
      "topicNumber": 2,
      "category": "CHAPTER 04 · TOPIC 02",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 04 · TOPIC 02</div><h2>Event loop and asynchronous I/O</h2><p class=\"lead\">An event loop handles many I/O-bound tasks by registering readiness or completion events instead of dedicating one blocked thread to each connection.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Keep event-loop callbacks short, move CPU-heavy work to bounded worker pools and apply backpressure to producers.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Blocking an event loop can stall unrelated connections and create extreme tail latency.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Compare a thread-per-request server with a non-blocking server for many slow clients.</p>\n</div></div>"
    },
    {
      "id": "topic-033",
      "order": 39,
      "title": "Thread pools",
      "kind": "topic",
      "partNumber": 4,
      "topicNumber": 3,
      "category": "CHAPTER 04 · TOPIC 03",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 04 · TOPIC 03</div><h2>Thread pools</h2><p class=\"lead\">A thread pool reuses a bounded set of workers to execute tasks. Pool size, queue capacity and rejection policy define how the system behaves under pressure.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Separate pools for workloads with different latency and blocking characteristics. Size using measurements, CPU count, downstream limits and queueing behaviour.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>An unbounded queue hides overload until latency and memory collapse.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Choose a bounded executor policy for an API that calls a slow legacy service.</p>\n</div></div>"
    },
    {
      "id": "topic-034",
      "order": 40,
      "title": "Connection pools",
      "kind": "topic",
      "partNumber": 4,
      "topicNumber": 4,
      "category": "CHAPTER 04 · TOPIC 04",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 04 · TOPIC 04</div><h2>Connection pools</h2><p class=\"lead\">A connection pool reuses expensive database or remote connections. It limits concurrent access and reduces handshake overhead.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Set pool size against database capacity, transaction duration and application replica count. Monitor acquisition wait, active, idle and timeout metrics.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>If every application replica has a large pool, aggregate connections can overwhelm the database.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Calculate the maximum database connections for 12 application pods.</p>\n</div></div>"
    },
    {
      "id": "topic-035",
      "order": 41,
      "title": "Virtual machines and containers",
      "kind": "topic",
      "partNumber": 4,
      "topicNumber": 5,
      "category": "CHAPTER 04 · TOPIC 05",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 04 · TOPIC 05</div><h2>Virtual machines and containers</h2><p class=\"lead\">Virtual machines virtualize hardware with separate guest operating systems. Containers isolate processes while sharing the host kernel, typically using namespaces and control groups.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Choose based on isolation, density, startup time, kernel needs and operational model. Treat container images as immutable, minimal and reproducible.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Containers are not equivalent to strong hardware isolation; privileged containers and host mounts expand risk.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Explain what a container runtime configures when starting a process.</p>\n</div></div>"
    },
    {
      "id": "topic-036",
      "order": 42,
      "title": "Kubernetes primitives",
      "kind": "topic",
      "partNumber": 4,
      "topicNumber": 6,
      "category": "CHAPTER 04 · TOPIC 06",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 04 · TOPIC 06</div><h2>Kubernetes primitives</h2><p class=\"lead\">Kubernetes reconciles declared desired state through controllers. Pods run workloads; Deployments manage replicas; Services provide stable discovery; ConfigMaps and Secrets inject configuration.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Define readiness, liveness and startup probes separately. Set resource requests and limits, disruption budgets, rollout strategy and autoscaling signals.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A liveness probe that depends on a downstream service can restart every pod during a dependency outage.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Design a rolling deployment that preserves capacity while replacing pods.</p>\n</div></div>"
    },
    {
      "id": "topic-037",
      "order": 43,
      "title": "Autoscaling",
      "kind": "topic",
      "partNumber": 4,
      "topicNumber": 7,
      "category": "CHAPTER 04 · TOPIC 07",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 04 · TOPIC 07</div><h2>Autoscaling</h2><p class=\"lead\">Autoscaling changes capacity in response to demand or resource signals. It is effective only when new capacity can start quickly and dependencies can absorb the additional load.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Use leading and lagging signals, stabilization windows, minimum capacity and scale-down safeguards. Include queue depth or concurrency where CPU is misleading.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Scaling on CPU alone misses I/O saturation; aggressive scale-down can cause oscillation.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Choose scaling metrics for an API and a background worker.</p>\n</div></div>"
    },
    {
      "id": "topic-038",
      "order": 44,
      "title": "Serverless computing",
      "kind": "topic",
      "partNumber": 4,
      "topicNumber": 8,
      "category": "CHAPTER 04 · TOPIC 08",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 04 · TOPIC 08</div><h2>Serverless computing</h2><p class=\"lead\">Serverless platforms abstract server provisioning and charge around execution or managed capacity. They suit event-driven, bursty and independently scalable tasks.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Evaluate cold starts, execution limits, concurrency, network access, state externalization and vendor constraints. Keep functions stateless where practical.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Long-running work, local state and uncontrolled fan-out can make serverless expensive or unreliable.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Decide whether image resizing belongs in a serverless function or a persistent worker.</p>\n</div></div>"
    },
    {
      "id": "topic-039",
      "order": 45,
      "title": "Configuration and secrets",
      "kind": "topic",
      "partNumber": 4,
      "topicNumber": 9,
      "category": "CHAPTER 04 · TOPIC 09",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 04 · TOPIC 09</div><h2>Configuration and secrets</h2><p class=\"lead\">Configuration controls environment-specific behaviour; secrets are credentials that require stronger access and lifecycle controls. Both need traceability and safe rollout.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Externalize configuration, validate it at startup, encrypt secrets at rest and in transit, restrict access and rotate credentials. Avoid logging secret values.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A secret baked into an image or committed to source control remains exposed even after a later deletion.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Plan database credential rotation without taking the service offline.</p>\n</div></div>"
    },
    {
      "id": "topic-040",
      "order": 46,
      "title": "Deployment strategies",
      "kind": "topic",
      "partNumber": 4,
      "topicNumber": 10,
      "category": "CHAPTER 04 · TOPIC 10",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 04 · TOPIC 10</div><h2>Deployment strategies</h2><p class=\"lead\">Deployment strategy determines how a new version reaches users. Rolling, blue-green and canary approaches trade resource cost, speed and blast radius.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Use health gates, automated rollback criteria, compatibility checks and gradual traffic shifts. Keep schema changes backward-compatible during mixed-version periods.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Application rollback cannot reverse an incompatible destructive database migration.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Plan a canary release for a service with a high-risk checkout endpoint.</p>\n</div></div>"
    },
    {
      "id": "chapter-05",
      "order": 47,
      "title": "Data Architecture and Storage",
      "kind": "divider",
      "partNumber": 5,
      "topicNumber": null,
      "category": "PART 05 · CHAPTER",
      "safeHtml": "\n    <div class=\"sd-chapter-divider\">\n      <div class=\"sd-chapter-overline\">PART 05 / 10</div>\n      <h1>Data Architecture and Storage</h1>\n      <p>Relational modelling represents entities and relationships with tables, keys and constraints. Normalization reduces update anomalies and makes invariants explicit.</p>\n      <div class=\"sd-chapter-count\">10 TOPICS · PAGES 041–050</div>\n    </div>\n    "
    },
    {
      "id": "topic-041",
      "order": 48,
      "title": "Relational data modelling",
      "kind": "topic",
      "partNumber": 5,
      "topicNumber": 1,
      "category": "CHAPTER 05 · TOPIC 01",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 05 · TOPIC 01</div><h2>Relational data modelling</h2><p class=\"lead\">Relational modelling represents entities and relationships with tables, keys and constraints. Normalization reduces update anomalies and makes invariants explicit.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Identify entities, candidate keys, cardinality and lifecycle. Use constraints for invariants that must survive concurrent application requests.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Relying only on application validation permits invalid states when multiple writers race.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Model customers, orders, order items and payments with appropriate keys.</p>\n</div></div>"
    },
    {
      "id": "topic-042",
      "order": 49,
      "title": "Choosing a database",
      "kind": "topic",
      "partNumber": 5,
      "topicNumber": 2,
      "category": "CHAPTER 05 · TOPIC 02",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 05 · TOPIC 02</div><h2>Choosing a database</h2><p class=\"lead\">Database selection begins with access patterns, consistency requirements, data shape, scale, operational skills and recovery needs—not popularity.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Compare relational, document, key-value, wide-column, graph, time-series and search systems against concrete queries and write patterns.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Choosing multiple databases too early creates synchronization and operational complexity.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Select storage for a ledger, a product catalogue and a full-text search index.</p>\n</div></div>"
    },
    {
      "id": "topic-043",
      "order": 50,
      "title": "Indexes",
      "kind": "topic",
      "partNumber": 5,
      "topicNumber": 3,
      "category": "CHAPTER 05 · TOPIC 03",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 05 · TOPIC 03</div><h2>Indexes</h2><p class=\"lead\">An index is an auxiliary data structure that accelerates selected queries at the cost of storage and write work. B-tree indexes support ordered lookup; specialized indexes support other access patterns.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Inspect query plans, selectivity, sort order and composite-prefix usage. Keep indexes aligned with real query predicates and remove unused ones.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Too many indexes slow writes and increase vacuum, cache and storage pressure.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Design a composite index for tenant, status and descending creation time.</p>\n</div></div>"
    },
    {
      "id": "topic-044",
      "order": 51,
      "title": "Transactions and ACID",
      "kind": "topic",
      "partNumber": 5,
      "topicNumber": 4,
      "category": "CHAPTER 05 · TOPIC 04",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 05 · TOPIC 04</div><h2>Transactions and ACID</h2><p class=\"lead\">A transaction groups operations into a unit with atomicity, consistency, isolation and durability guarantees. The exact isolation behaviour depends on the database implementation.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Define transaction boundaries around business invariants. Keep transactions short, avoid remote calls inside them and understand commit failure ambiguity.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A transaction does not automatically include a message broker or another service.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Design an atomic transfer between two accounts in one database.</p>\n</div></div>"
    },
    {
      "id": "topic-045",
      "order": 52,
      "title": "Isolation levels",
      "kind": "topic",
      "partNumber": 5,
      "topicNumber": 5,
      "category": "CHAPTER 05 · TOPIC 05",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 05 · TOPIC 05</div><h2>Isolation levels</h2><p class=\"lead\">Isolation levels control which concurrent effects a transaction can observe. Common anomalies include dirty reads, non-repeatable reads, phantom reads and write skew.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Understand the database's implementation, including MVCC and locking. Choose the weakest isolation that still preserves the required invariant, then test concurrency.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>An isolation label does not guarantee identical semantics across database engines.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Demonstrate how two concurrent reservations can oversell one seat.</p>\n</div></div>"
    },
    {
      "id": "topic-046",
      "order": 53,
      "title": "Optimistic and pessimistic locking",
      "kind": "topic",
      "partNumber": 5,
      "topicNumber": 6,
      "category": "CHAPTER 05 · TOPIC 06",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 05 · TOPIC 06</div><h2>Optimistic and pessimistic locking</h2><p class=\"lead\">Optimistic locking detects conflicting writes using a version or compare-and-set condition. Pessimistic locking prevents selected conflicts by holding locks.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Use optimistic locking when conflicts are uncommon and retries are acceptable. Use pessimistic locks for short critical sections where contention is expected and lock ordering is controlled.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Long-held locks create deadlocks and queueing; blind optimistic retries can starve a hot record.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Choose a locking approach for editing a shared document and reserving inventory.</p>\n</div></div>"
    },
    {
      "id": "topic-047",
      "order": 54,
      "title": "Replication",
      "kind": "topic",
      "partNumber": 5,
      "topicNumber": 7,
      "category": "CHAPTER 05 · TOPIC 07",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 05 · TOPIC 07</div><h2>Replication</h2><p class=\"lead\">Replication copies data across nodes for availability, read scale or geographic distribution. Replicas may lag behind the primary depending on acknowledgement and transport policy.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Define synchronous versus asynchronous acknowledgement, failover authority, replication lag monitoring and read-after-write behaviour.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A stale replica can return data that appears to have disappeared after a successful write.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Explain why a user may not immediately see a newly updated profile on a read replica.</p>\n</div></div>"
    },
    {
      "id": "topic-048",
      "order": 55,
      "title": "Partitioning and sharding",
      "kind": "topic",
      "partNumber": 5,
      "topicNumber": 8,
      "category": "CHAPTER 05 · TOPIC 08",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 05 · TOPIC 08</div><h2>Partitioning and sharding</h2><p class=\"lead\">Partitioning divides a dataset into manageable subsets. Sharding distributes subsets across independent database nodes to increase capacity and isolate workload.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Choose a key with balanced distribution and query locality. Plan resharding, hot-key mitigation, cross-shard queries and tenant movement.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A monotonically increasing key can concentrate writes; poor shard keys make common queries scatter across all nodes.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Shard an order database by customer while supporting global operational reporting.</p>\n</div></div>"
    },
    {
      "id": "topic-049",
      "order": 56,
      "title": "Storage systems",
      "kind": "topic",
      "partNumber": 5,
      "topicNumber": 9,
      "category": "CHAPTER 05 · TOPIC 09",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 05 · TOPIC 09</div><h2>Storage systems</h2><p class=\"lead\">Block storage exposes addressable volumes; file storage exposes directories and files; object storage stores objects with metadata and APIs. Their latency, semantics and scale differ.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Choose storage based on access pattern, sharing, durability, throughput and lifecycle. Use object storage for large immutable blobs and metadata in a database when appropriate.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Treating object storage as a POSIX filesystem can create correctness and performance problems.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Design upload and retrieval for user documents with metadata, virus scanning and retention.</p>\n</div></div>"
    },
    {
      "id": "topic-050",
      "order": 57,
      "title": "Backups and recovery",
      "kind": "topic",
      "partNumber": 5,
      "topicNumber": 10,
      "category": "CHAPTER 05 · TOPIC 10",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 05 · TOPIC 10</div><h2>Backups and recovery</h2><p class=\"lead\">Backups provide recoverability from deletion, corruption, ransomware and infrastructure loss. Replication alone copies mistakes and is not a backup strategy.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Define recovery point objective and recovery time objective. Combine snapshots, transaction logs, off-site copies, retention policy and regular restore drills.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A backup that has never been restored is an assumption, not a proven recovery capability.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Write a recovery plan for a database with a 15-minute RPO.</p>\n</div></div>"
    },
    {
      "id": "chapter-06",
      "order": 58,
      "title": "Caching and Performance",
      "kind": "divider",
      "partNumber": 6,
      "topicNumber": null,
      "category": "PART 06 · CHAPTER",
      "safeHtml": "\n    <div class=\"sd-chapter-divider\">\n      <div class=\"sd-chapter-overline\">PART 06 / 10</div>\n      <h1>Caching and Performance</h1>\n      <p>Caching stores reusable results closer to consumers to reduce latency and work on expensive dependencies. It is most effective when access has locality and the cached result can be safely reused.</p>\n      <div class=\"sd-chapter-count\">10 TOPICS · PAGES 051–060</div>\n    </div>\n    "
    },
    {
      "id": "topic-051",
      "order": 59,
      "title": "Why caching works",
      "kind": "topic",
      "partNumber": 6,
      "topicNumber": 1,
      "category": "CHAPTER 06 · TOPIC 01",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 06 · TOPIC 01</div><h2>Why caching works</h2><p class=\"lead\">Caching stores reusable results closer to consumers to reduce latency and work on expensive dependencies. It is most effective when access has locality and the cached result can be safely reused.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Identify hot reads, computation cost, freshness requirements and cacheable representations. Measure hit rate alongside latency and origin load.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A high hit rate can still hide poor user latency if misses are extremely expensive.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Identify three cache opportunities in a product catalogue service.</p>\n</div></div>"
    },
    {
      "id": "topic-052",
      "order": 60,
      "title": "Cache-aside pattern",
      "kind": "topic",
      "partNumber": 6,
      "topicNumber": 2,
      "category": "CHAPTER 06 · TOPIC 02",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 06 · TOPIC 02</div><h2>Cache-aside pattern</h2><p class=\"lead\">In cache-aside, the application checks the cache, reads the source on a miss and populates the cache. The application owns the lookup and invalidation logic.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Use bounded TTLs, explicit key design, negative caching where appropriate and stampede protection for hot misses.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Concurrent misses can trigger a thundering herd against the database.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Design cache-aside for product details with a five-minute freshness target.</p>\n</div></div>"
    },
    {
      "id": "topic-053",
      "order": 61,
      "title": "Write-through and write-behind",
      "kind": "topic",
      "partNumber": 6,
      "topicNumber": 3,
      "category": "CHAPTER 06 · TOPIC 03",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 06 · TOPIC 03</div><h2>Write-through and write-behind</h2><p class=\"lead\">Write-through updates the cache as part of the write path; write-behind acknowledges cache writes and persists later. They differ in durability and consistency risk.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Use write-through when immediate cache coherence is important and the write path can tolerate the extra dependency. Use write-behind only with durable queues, replay and loss controls.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A volatile write-behind buffer can lose acknowledged data during a crash.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Compare write-through and write-behind for user preferences versus financial balances.</p>\n</div></div>"
    },
    {
      "id": "topic-054",
      "order": 62,
      "title": "Cache invalidation",
      "kind": "topic",
      "partNumber": 6,
      "topicNumber": 4,
      "category": "CHAPTER 06 · TOPIC 04",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 06 · TOPIC 04</div><h2>Cache invalidation</h2><p class=\"lead\">Invalidation removes or refreshes cached values when source data changes. It is difficult because multiple keys and replicas may represent the same underlying fact.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Prefer explicit versioning, event-driven invalidation or short TTLs based on the consistency requirement. Document what happens when invalidation events are lost.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A cache can serve stale data indefinitely if keys have no expiry and invalidation fails.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Design invalidation when a product price changes across detail and search caches.</p>\n</div></div>"
    },
    {
      "id": "topic-055",
      "order": 63,
      "title": "Cache stampede and hot keys",
      "kind": "topic",
      "partNumber": 6,
      "topicNumber": 5,
      "category": "CHAPTER 06 · TOPIC 05",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 06 · TOPIC 05</div><h2>Cache stampede and hot keys</h2><p class=\"lead\">A stampede occurs when many requests regenerate the same expired entry. A hot key concentrates traffic on one cache node or shard.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Use request coalescing, single-flight locks, jittered TTLs, stale-while-revalidate and key replication or local caching for hot reads.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A distributed lock can become another bottleneck if its lease and failure semantics are poorly designed.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Protect a popular event page when its cached entry expires at once.</p>\n</div></div>"
    },
    {
      "id": "topic-056",
      "order": 64,
      "title": "Redis data structures",
      "kind": "topic",
      "partNumber": 6,
      "topicNumber": 6,
      "category": "CHAPTER 06 · TOPIC 06",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 06 · TOPIC 06</div><h2>Redis data structures</h2><p class=\"lead\">Redis offers strings, hashes, lists, sets, sorted sets, streams and probabilistic structures. The data type should match the operation and memory profile.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Model key naming, expiry, atomic commands, memory limits and persistence. Use scripts or transactions carefully for multi-step atomicity.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Large keys, expensive scans and unbounded collections can block or destabilize a Redis node.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Choose a sorted set for a leaderboard and a stream for event consumption.</p>\n</div></div>"
    },
    {
      "id": "topic-057",
      "order": 65,
      "title": "Cache eviction and memory",
      "kind": "topic",
      "partNumber": 6,
      "topicNumber": 7,
      "category": "CHAPTER 06 · TOPIC 07",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 06 · TOPIC 07</div><h2>Cache eviction and memory</h2><p class=\"lead\">Eviction policy decides what happens when a cache reaches its memory limit. LRU, LFU and TTL-oriented policies encode different assumptions about reuse.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Measure object overhead, fragmentation, key cardinality and eviction rates. Set max memory and a policy deliberately; keep cache data reconstructable where possible.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>An unexpected eviction wave can cause a database traffic spike.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Estimate memory for five million cached objects including key and metadata overhead.</p>\n</div></div>"
    },
    {
      "id": "topic-058",
      "order": 66,
      "title": "Performance profiling",
      "kind": "topic",
      "partNumber": 6,
      "topicNumber": 8,
      "category": "CHAPTER 06 · TOPIC 08",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 06 · TOPIC 08</div><h2>Performance profiling</h2><p class=\"lead\">Profiling identifies where CPU, allocation, locks, I/O and waiting time are spent. It turns optimization from intuition into evidence.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Use traces for request paths, profiles for CPU and allocation, query plans for database work and load tests for system behaviour.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Optimizing a microbenchmark may not improve end-to-end throughput.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Investigate a service whose CPU is low but p99 latency is high.</p>\n</div></div>"
    },
    {
      "id": "topic-059",
      "order": 67,
      "title": "Queueing and backpressure",
      "kind": "topic",
      "partNumber": 6,
      "topicNumber": 9,
      "category": "CHAPTER 06 · TOPIC 09",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 06 · TOPIC 09</div><h2>Queueing and backpressure</h2><p class=\"lead\">Queues absorb temporary differences between producers and consumers. Backpressure communicates that downstream capacity is limited and prevents uncontrolled accumulation.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Bound queue length, define rejection or shedding behaviour, monitor age of oldest item and scale consumers based on sustainable throughput.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>An unbounded queue converts overload into memory exhaustion and extreme delay.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Choose queue capacity and overload response for an email dispatch worker.</p>\n</div></div>"
    },
    {
      "id": "topic-060",
      "order": 68,
      "title": "Load testing",
      "kind": "topic",
      "partNumber": 6,
      "topicNumber": 10,
      "category": "CHAPTER 06 · TOPIC 10",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 06 · TOPIC 10</div><h2>Load testing</h2><p class=\"lead\">Load testing measures system behaviour under a defined workload. Stress, spike, soak and capacity tests answer different questions.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Model realistic request mix, data volume, cache state and user think time. Monitor every dependency and test beyond expected peak with controlled safeguards.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A test that hits only the API tier while mocking the database cannot validate system capacity.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Create a test plan for 5,000 requests/second with a 70:30 read/write mix.</p>\n</div></div>"
    },
    {
      "id": "chapter-07",
      "order": 69,
      "title": "Distributed Systems and Messaging",
      "kind": "divider",
      "partNumber": 7,
      "topicNumber": null,
      "category": "PART 07 · CHAPTER",
      "safeHtml": "\n    <div class=\"sd-chapter-divider\">\n      <div class=\"sd-chapter-overline\">PART 07 / 10</div>\n      <h1>Distributed Systems and Messaging</h1>\n      <p>A distributed system consists of independent processes communicating over a network. Partial failure is normal: one component can fail while others continue and cannot immediately know its state.</p>\n      <div class=\"sd-chapter-count\">10 TOPICS · PAGES 061–070</div>\n    </div>\n    "
    },
    {
      "id": "topic-061",
      "order": 70,
      "title": "Distributed system fundamentals",
      "kind": "topic",
      "partNumber": 7,
      "topicNumber": 1,
      "category": "CHAPTER 07 · TOPIC 01",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 07 · TOPIC 01</div><h2>Distributed system fundamentals</h2><p class=\"lead\">A distributed system consists of independent processes communicating over a network. Partial failure is normal: one component can fail while others continue and cannot immediately know its state.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Design around timeouts, retries, duplicate messages, reordering, partitions and uncertain outcomes. Make ownership and recovery explicit.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A network timeout does not prove that the remote operation did not happen.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Describe the states after a client times out while a server commits a write.</p>\n</div></div>"
    },
    {
      "id": "topic-062",
      "order": 71,
      "title": "Service discovery",
      "kind": "topic",
      "partNumber": 7,
      "topicNumber": 2,
      "category": "CHAPTER 07 · TOPIC 02",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 07 · TOPIC 02</div><h2>Service discovery</h2><p class=\"lead\">Service discovery maps a logical service name to currently available instances. It can be client-side, server-side or provided by a platform control plane.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Define registration, health, expiry, load selection and connection refresh. Prefer stable logical names over hard-coded instance addresses.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Stale discovery data can route traffic to terminated instances.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Trace how a Kubernetes Service routes traffic to changing pods.</p>\n</div></div>"
    },
    {
      "id": "topic-063",
      "order": 72,
      "title": "Synchronous communication",
      "kind": "topic",
      "partNumber": 7,
      "topicNumber": 3,
      "category": "CHAPTER 07 · TOPIC 03",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 07 · TOPIC 03</div><h2>Synchronous communication</h2><p class=\"lead\">Synchronous calls provide an immediate response and make request dependencies visible. They also couple availability and latency across the call chain.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Keep call depth small, set deadlines and propagate cancellation. Use synchronous calls when the caller needs the result to continue safely.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A chain of five services multiplies the probability and latency of dependency failure.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Draw the dependency graph for checkout and identify the critical path.</p>\n</div></div>"
    },
    {
      "id": "topic-064",
      "order": 73,
      "title": "Asynchronous messaging",
      "kind": "topic",
      "partNumber": 7,
      "topicNumber": 4,
      "category": "CHAPTER 07 · TOPIC 04",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 07 · TOPIC 04</div><h2>Asynchronous messaging</h2><p class=\"lead\">Messaging decouples producers and consumers in time. It supports buffering, fan-out and independent processing, but introduces eventual completion and operational state.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Define event schema, ownership, delivery guarantee, ordering key, retry policy, dead-letter handling and replay procedure.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A message accepted by a broker is not necessarily processed successfully by a consumer.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Design order-created events for inventory, shipping and notifications.</p>\n</div></div>"
    },
    {
      "id": "topic-065",
      "order": 74,
      "title": "Kafka architecture",
      "kind": "topic",
      "partNumber": 7,
      "topicNumber": 5,
      "category": "CHAPTER 07 · TOPIC 05",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 07 · TOPIC 05</div><h2>Kafka architecture</h2><p class=\"lead\">Kafka organizes records into topics and partitions. Brokers store replicated logs; producers append records and consumers track offsets within consumer groups.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Choose partition keys for ordering and parallelism. Configure replication factor, acknowledgements, retention and consumer lag alerts.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A hot partition limits throughput even when other partitions are idle.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Choose a partition key for events belonging to one customer account.</p>\n</div></div>"
    },
    {
      "id": "topic-066",
      "order": 75,
      "title": "Delivery semantics",
      "kind": "topic",
      "partNumber": 7,
      "topicNumber": 6,
      "category": "CHAPTER 07 · TOPIC 06",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 07 · TOPIC 06</div><h2>Delivery semantics</h2><p class=\"lead\">At-most-once may lose messages but avoids redelivery; at-least-once may duplicate; exactly-once claims require a carefully bounded definition and coordinated state changes.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Make consumers idempotent, store processed identifiers where needed and understand broker transaction boundaries. Distinguish exactly-once processing within a platform from external side effects.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A broker transaction cannot automatically make a payment provider call exactly once.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Design a consumer that safely handles the same order event twice.</p>\n</div></div>"
    },
    {
      "id": "topic-067",
      "order": 76,
      "title": "Ordering and partition keys",
      "kind": "topic",
      "partNumber": 7,
      "topicNumber": 7,
      "category": "CHAPTER 07 · TOPIC 07",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 07 · TOPIC 07</div><h2>Ordering and partition keys</h2><p class=\"lead\">Ordering is usually guaranteed only within a defined partition or key scope. Global ordering reduces parallelism and is rarely necessary.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Identify the smallest aggregate that requires order. Partition by that identity and make consumers handle gaps or stale events if the domain permits.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Using a random key can scatter related events and destroy required ordering.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Ensure account balance events are processed in sequence per account.</p>\n</div></div>"
    },
    {
      "id": "topic-068",
      "order": 77,
      "title": "Event schema evolution",
      "kind": "topic",
      "partNumber": 7,
      "topicNumber": 8,
      "category": "CHAPTER 07 · TOPIC 08",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 07 · TOPIC 08</div><h2>Event schema evolution</h2><p class=\"lead\">Events are long-lived contracts consumed by independently deployed services. Schema evolution must preserve compatibility across old producers and consumers.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Use schema registry or equivalent validation, additive changes, defaults and explicit versioning rules. Test old-consumer/new-producer combinations.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Renaming or changing the meaning of a field can silently corrupt downstream interpretation.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Evolve an OrderPlaced event to include fulfilment region.</p>\n</div></div>"
    },
    {
      "id": "topic-069",
      "order": 78,
      "title": "Outbox and saga patterns",
      "kind": "topic",
      "partNumber": 7,
      "topicNumber": 9,
      "category": "CHAPTER 07 · TOPIC 09",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 07 · TOPIC 09</div><h2>Outbox and saga patterns</h2><p class=\"lead\">The outbox pattern atomically stores a business change and an event record in one database transaction. A relay publishes the event. A saga coordinates multi-step distributed work through local transactions and compensations.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Use outbox polling or change-data capture, deduplicate publication and make saga steps resumable. Define timeout, compensation and manual intervention states.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Publishing directly after a database commit can lose the event if the process crashes between the two actions.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Design a checkout saga across order, inventory and payment services.</p>\n</div></div>"
    },
    {
      "id": "topic-070",
      "order": 79,
      "title": "Consistency and consensus",
      "kind": "topic",
      "partNumber": 7,
      "topicNumber": 10,
      "category": "CHAPTER 07 · TOPIC 10",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 07 · TOPIC 10</div><h2>Consistency and consensus</h2><p class=\"lead\">Consistency describes what values clients may observe; consensus is a protocol for nodes to agree on a value or log under specified failure assumptions. They are related but not interchangeable.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Specify read/write guarantees, quorum assumptions, leader election and partition behaviour. Use consensus-backed systems when coordinated decisions are required.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A quorum setting alone does not explain application-level consistency or conflict resolution.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Explain the difference between eventual consistency and a replicated consensus log.</p>\n</div></div>"
    },
    {
      "id": "chapter-08",
      "order": 80,
      "title": "Reliability, Security and Operations",
      "kind": "divider",
      "partNumber": 8,
      "topicNumber": null,
      "category": "PART 08 · CHAPTER",
      "safeHtml": "\n    <div class=\"sd-chapter-divider\">\n      <div class=\"sd-chapter-overline\">PART 08 / 10</div>\n      <h1>Reliability, Security and Operations</h1>\n      <p>Availability is the proportion of time a service fulfils its intended function. An SLO defines a target over a measurement window; an error budget expresses tolerated unreliability.</p>\n      <div class=\"sd-chapter-count\">10 TOPICS · PAGES 071–080</div>\n    </div>\n    "
    },
    {
      "id": "topic-071",
      "order": 81,
      "title": "Availability and SLOs",
      "kind": "topic",
      "partNumber": 8,
      "topicNumber": 1,
      "category": "CHAPTER 08 · TOPIC 01",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 08 · TOPIC 01</div><h2>Availability and SLOs</h2><p class=\"lead\">Availability is the proportion of time a service fulfils its intended function. An SLO defines a target over a measurement window; an error budget expresses tolerated unreliability.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Choose user-centred indicators such as successful requests and acceptable latency. Set alerting based on burn rate and define ownership for budget exhaustion.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A host-up check can report healthy while users cannot complete the critical workflow.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Define an availability SLI for a payment authorization endpoint.</p>\n</div></div>"
    },
    {
      "id": "topic-072",
      "order": 82,
      "title": "Failure domains",
      "kind": "topic",
      "partNumber": 8,
      "topicNumber": 2,
      "category": "CHAPTER 08 · TOPIC 02",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 08 · TOPIC 02</div><h2>Failure domains</h2><p class=\"lead\">A failure domain is a set of components likely to fail together, such as a process, host, rack, zone or region. Redundancy is useful only when replicas do not share the same failure.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Map dependencies to zones and regions. Separate control plane, data plane and recovery dependencies. Test loss of each important domain.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Two replicas in one zone are not resilient to zone loss.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Design a service across three availability zones and describe its failover behaviour.</p>\n</div></div>"
    },
    {
      "id": "topic-073",
      "order": 83,
      "title": "Circuit breakers and bulkheads",
      "kind": "topic",
      "partNumber": 8,
      "topicNumber": 3,
      "category": "CHAPTER 08 · TOPIC 03",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 08 · TOPIC 03</div><h2>Circuit breakers and bulkheads</h2><p class=\"lead\">A circuit breaker stops calls to a failing dependency after a threshold and later probes recovery. Bulkheads isolate resources so one workload cannot consume all capacity.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Set rolling failure windows, open duration, half-open probes and fallback behaviour. Isolate pools by dependency or workload class.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A breaker that opens on business errors can block healthy traffic; a fallback that returns fake success corrupts state.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Protect an API from a slow recommendation service without affecting checkout.</p>\n</div></div>"
    },
    {
      "id": "topic-074",
      "order": 84,
      "title": "Rate limiting",
      "kind": "topic",
      "partNumber": 8,
      "topicNumber": 4,
      "category": "CHAPTER 08 · TOPIC 04",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 08 · TOPIC 04</div><h2>Rate limiting</h2><p class=\"lead\">Rate limiting constrains request volume per identity, resource or time window. It protects fairness and capacity and can enforce product quotas.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Choose token bucket, leaky bucket, fixed window or sliding window based on burst tolerance and precision. Define distributed state, identity and rejection response.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A per-process limiter multiplies the effective quota across replicas unless coordinated.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Set separate limits for anonymous clients, authenticated users and partners.</p>\n</div></div>"
    },
    {
      "id": "topic-075",
      "order": 85,
      "title": "Observability: logs, metrics and traces",
      "kind": "topic",
      "partNumber": 8,
      "topicNumber": 5,
      "category": "CHAPTER 08 · TOPIC 05",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 08 · TOPIC 05</div><h2>Observability: logs, metrics and traces</h2><p class=\"lead\">Logs describe events, metrics summarize numeric behaviour and traces connect spans across a request path. Together they support diagnosis from symptom to cause.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Use structured logs, stable metric labels, trace context propagation and sampling. Avoid high-cardinality identifiers as metric dimensions.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Logging every request body can leak personal data and create high storage cost.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Instrument a checkout request across gateway, order, payment and database.</p>\n</div></div>"
    },
    {
      "id": "topic-076",
      "order": 86,
      "title": "Incident response",
      "kind": "topic",
      "partNumber": 8,
      "topicNumber": 6,
      "category": "CHAPTER 08 · TOPIC 06",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 08 · TOPIC 06</div><h2>Incident response</h2><p class=\"lead\">Incident response restores user impact safely while preserving enough evidence to understand the failure. It needs clear roles, communication and decision authority.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Use severity definitions, incident commander, mitigation checklist, status updates and a timeline. Prefer reversible mitigations before risky permanent fixes.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Uncoordinated debugging and simultaneous changes increase outage duration.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Write the first 15-minute response plan for a database connection exhaustion incident.</p>\n</div></div>"
    },
    {
      "id": "topic-077",
      "order": 87,
      "title": "Disaster recovery",
      "kind": "topic",
      "partNumber": 8,
      "topicNumber": 7,
      "category": "CHAPTER 08 · TOPIC 07",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 08 · TOPIC 07</div><h2>Disaster recovery</h2><p class=\"lead\">Disaster recovery restores service after a severe event. RTO is the target time to restore; RPO is the maximum acceptable data-loss window.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Document backup sources, restore sequence, dependencies, credentials, DNS changes and validation. Exercise the plan with realistic failure scenarios.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A standby region without tested data promotion and traffic switching is not a recovery plan.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Create a recovery runbook for loss of the primary region.</p>\n</div></div>"
    },
    {
      "id": "topic-078",
      "order": 88,
      "title": "Threat modelling",
      "kind": "topic",
      "partNumber": 8,
      "topicNumber": 8,
      "category": "CHAPTER 08 · TOPIC 08",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 08 · TOPIC 08</div><h2>Threat modelling</h2><p class=\"lead\">Threat modelling identifies assets, trust boundaries, attackers, attack paths and mitigations. It should be performed during design and revisited as the system changes.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Map data flows and entry points. Consider spoofing, tampering, repudiation, information disclosure, denial of service and privilege escalation.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Security reviews that focus only on network perimeter miss authorization and business-logic abuse.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Threat-model a file upload service with public links and private documents.</p>\n</div></div>"
    },
    {
      "id": "topic-079",
      "order": 89,
      "title": "Data protection and privacy",
      "kind": "topic",
      "partNumber": 8,
      "topicNumber": 9,
      "category": "CHAPTER 08 · TOPIC 09",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 08 · TOPIC 09</div><h2>Data protection and privacy</h2><p class=\"lead\">Data protection covers collection, use, access, retention, sharing and deletion. Security controls must reflect data sensitivity and legal obligations.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Classify data, minimize collection, encrypt appropriately, restrict access, audit sensitive actions and define deletion and retention workflows.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Encryption does not fix excessive collection, broad access or indefinite retention.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Design a lifecycle for customer identity documents from upload to deletion.</p>\n</div></div>"
    },
    {
      "id": "topic-080",
      "order": 90,
      "title": "Capacity incidents and overload",
      "kind": "topic",
      "partNumber": 8,
      "topicNumber": 10,
      "category": "CHAPTER 08 · TOPIC 10",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 08 · TOPIC 10</div><h2>Capacity incidents and overload</h2><p class=\"lead\">Overload occurs when incoming work exceeds sustainable service capacity. It can trigger queue growth, timeouts, retries and cascading failures.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Protect critical paths with admission control, bounded queues, load shedding, priority classes and dependency budgets. Recover gradually after saturation.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Allowing all traffic to queue equally can prevent high-value operations from completing.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Define graceful degradation when search is overloaded but checkout must remain available.</p>\n</div></div>"
    },
    {
      "id": "chapter-09",
      "order": 91,
      "title": "Domain Case Studies",
      "kind": "divider",
      "partNumber": 9,
      "topicNumber": null,
      "category": "PART 09 · CHAPTER",
      "safeHtml": "\n    <div class=\"sd-chapter-divider\">\n      <div class=\"sd-chapter-overline\">PART 09 / 10</div>\n      <h1>Domain Case Studies</h1>\n      <p>A URL shortener maps a compact identifier to a destination and redirects clients. The read path is high volume; the write path creates mappings and validates policy.</p>\n      <div class=\"sd-chapter-count\">10 TOPICS · PAGES 081–090</div>\n    </div>\n    "
    },
    {
      "id": "topic-081",
      "order": 92,
      "title": "URL shortener",
      "kind": "topic",
      "partNumber": 9,
      "topicNumber": 1,
      "category": "CHAPTER 09 · TOPIC 01",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 09 · TOPIC 01</div><h2>URL shortener</h2><p class=\"lead\">A URL shortener maps a compact identifier to a destination and redirects clients. The read path is high volume; the write path creates mappings and validates policy.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Generate collision-resistant identifiers, store mapping with expiry and abuse metadata, and use cache for hot redirects. Decide whether links are mutable and how analytics are recorded.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Redirect analytics on the critical path can slow every visit; malicious URLs create security and reputation risk.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Estimate keyspace size and design a redirect path with a cache and durable store.</p>\n</div></div>"
    },
    {
      "id": "topic-082",
      "order": 93,
      "title": "News feed",
      "kind": "topic",
      "partNumber": 9,
      "topicNumber": 2,
      "category": "CHAPTER 09 · TOPIC 02",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 09 · TOPIC 02</div><h2>News feed</h2><p class=\"lead\">A feed assembles content relevant to a user. Fan-out-on-write precomputes feeds for readers; fan-out-on-read assembles content at request time.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Choose a hybrid based on follower distribution, freshness and read/write ratio. Rank candidates separately from retrieval and paginate with stable cursors.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Celebrity accounts create huge fan-out; stale precomputed feeds can omit recent content.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Design a feed for ordinary users and accounts with millions of followers.</p>\n</div></div>"
    },
    {
      "id": "topic-083",
      "order": 94,
      "title": "Chat and messaging",
      "kind": "topic",
      "partNumber": 9,
      "topicNumber": 3,
      "category": "CHAPTER 09 · TOPIC 03",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 09 · TOPIC 03</div><h2>Chat and messaging</h2><p class=\"lead\">A chat system manages conversations, message persistence, delivery, read state, presence and notifications. Real-time transport is only one part of the product.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Use durable message IDs, per-conversation ordering, reconnect cursors and offline delivery. Separate message storage from ephemeral presence.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>WebSocket connectivity does not guarantee durable delivery or exactly-once display.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Design reconnect after a mobile device loses network for ten minutes.</p>\n</div></div>"
    },
    {
      "id": "topic-084",
      "order": 95,
      "title": "Email delivery",
      "kind": "topic",
      "partNumber": 9,
      "topicNumber": 4,
      "category": "CHAPTER 09 · TOPIC 04",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 09 · TOPIC 04</div><h2>Email delivery</h2><p class=\"lead\">Email sending and receiving involve submission, routing, queues, retries, spam controls, mailbox storage and retrieval protocols.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Separate acceptance from final delivery. Track message state, bounce reasons and provider response. Use idempotency and reputation controls.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A successful SMTP handoff does not prove inbox placement or user receipt.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Model the lifecycle of a transactional email from API request to delivery report.</p>\n</div></div>"
    },
    {
      "id": "topic-085",
      "order": 96,
      "title": "Payment processing",
      "kind": "topic",
      "partNumber": 9,
      "topicNumber": 5,
      "category": "CHAPTER 09 · TOPIC 05",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 09 · TOPIC 05</div><h2>Payment processing</h2><p class=\"lead\">A payment system coordinates intent, authorization, capture, refund, settlement and reconciliation across internal services and external providers.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Use explicit payment states, idempotency keys, immutable financial records and provider references. Treat timeouts as unknown outcomes until reconciled.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A timeout after authorization can lead to duplicate charges if the retry creates a new payment.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Design payment state transitions and a safe retry for an ambiguous provider response.</p>\n</div></div>"
    },
    {
      "id": "topic-086",
      "order": 97,
      "title": "Inventory and flash sale",
      "kind": "topic",
      "partNumber": 9,
      "topicNumber": 6,
      "category": "CHAPTER 09 · TOPIC 06",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 09 · TOPIC 06</div><h2>Inventory and flash sale</h2><p class=\"lead\">Inventory systems must prevent overselling while handling bursts and contention. A flash sale creates hot products and synchronized demand.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Use atomic conditional decrement or reservation records, expiry for holds and a clear confirmation boundary. Queue or shed traffic before the database is overwhelmed.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A read-then-write stock check races under concurrency; cache-only stock is not authoritative.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Design reservation for the last 100 units under 10,000 concurrent attempts.</p>\n</div></div>"
    },
    {
      "id": "topic-087",
      "order": 98,
      "title": "Ride matching",
      "kind": "topic",
      "partNumber": 9,
      "topicNumber": 7,
      "category": "CHAPTER 09 · TOPIC 07",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 09 · TOPIC 07</div><h2>Ride matching</h2><p class=\"lead\">A ride-matching system ingests driver locations, finds nearby candidates, estimates arrival and manages an offer/accept lifecycle.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Use geospatial indexing, freshness timestamps and bounded candidate search. Keep matching separate from trip state and payment.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Stale location or duplicate acceptance can assign one driver to multiple trips.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Design a matching flow that tolerates location updates arriving out of order.</p>\n</div></div>"
    },
    {
      "id": "topic-088",
      "order": 99,
      "title": "Maps and geospatial search",
      "kind": "topic",
      "partNumber": 9,
      "topicNumber": 8,
      "category": "CHAPTER 09 · TOPIC 08",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 09 · TOPIC 08</div><h2>Maps and geospatial search</h2><p class=\"lead\">Map systems combine tile generation, spatial data, routing graphs, geocoding and location queries. Nearby search is a spatial filtering problem followed by ranking.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Use geohash, quadtrees, R-trees or grid cells according to query shape and update patterns. Apply exact distance filtering after coarse candidate selection.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A simple latitude/longitude rectangle can distort distance and miss edge cases near coordinate boundaries.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Find nearby restaurants within a radius and rank by distance and relevance.</p>\n</div></div>"
    },
    {
      "id": "topic-089",
      "order": 100,
      "title": "Stock exchange order matching",
      "kind": "topic",
      "partNumber": 9,
      "topicNumber": 9,
      "category": "CHAPTER 09 · TOPIC 09",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 09 · TOPIC 09</div><h2>Stock exchange order matching</h2><p class=\"lead\">An exchange matches buy and sell orders according to price-time priority or another published market rule. Deterministic ordering and auditability are central.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Keep the matching engine close to the order book, sequence commands and isolate market data distribution from matching decisions.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A slow external call inside the matching critical path can destroy latency and determinism.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Explain how a limit order enters the book and matches against resting orders.</p>\n</div></div>"
    },
    {
      "id": "topic-090",
      "order": 101,
      "title": "Metrics and analytics platform",
      "kind": "topic",
      "partNumber": 9,
      "topicNumber": 10,
      "category": "CHAPTER 09 · TOPIC 10",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 09 · TOPIC 10</div><h2>Metrics and analytics platform</h2><p class=\"lead\">A metrics platform ingests measurements, aggregates them across time windows and serves queries for dashboards and alerts.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Use time-series-aware partitioning, retention tiers, cardinality controls and pre-aggregation. Separate ingestion availability from query availability.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Unbounded label cardinality can multiply storage and index costs dramatically.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Design a metrics pipeline for 100,000 services reporting every 10 seconds.</p>\n</div></div>"
    },
    {
      "id": "chapter-10",
      "order": 102,
      "title": "Advanced Design Practice",
      "kind": "divider",
      "partNumber": 10,
      "topicNumber": null,
      "category": "PART 10 · CHAPTER",
      "safeHtml": "\n    <div class=\"sd-chapter-divider\">\n      <div class=\"sd-chapter-overline\">PART 10 / 10</div>\n      <h1>Advanced Design Practice</h1>\n      <p>Multi-region design places compute and possibly data in multiple geographic regions to improve latency and resilience. It introduces replication and ownership complexity.</p>\n      <div class=\"sd-chapter-count\">10 TOPICS · PAGES 091–100</div>\n    </div>\n    "
    },
    {
      "id": "topic-091",
      "order": 103,
      "title": "Multi-region architecture",
      "kind": "topic",
      "partNumber": 10,
      "topicNumber": 1,
      "category": "CHAPTER 10 · TOPIC 01",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 10 · TOPIC 01</div><h2>Multi-region architecture</h2><p class=\"lead\">Multi-region design places compute and possibly data in multiple geographic regions to improve latency and resilience. It introduces replication and ownership complexity.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Choose active-passive or active-active deliberately. Define write authority, conflict resolution, failover fencing, data residency and regional dependency behaviour.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Two regions independently accepting writes can create conflicts that are difficult to reconcile.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Design a read-local, single-writer architecture with a documented regional failover.</p>\n</div></div>"
    },
    {
      "id": "topic-092",
      "order": 104,
      "title": "Multi-tenancy",
      "kind": "topic",
      "partNumber": 10,
      "topicNumber": 2,
      "category": "CHAPTER 10 · TOPIC 02",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 10 · TOPIC 02</div><h2>Multi-tenancy</h2><p class=\"lead\">Multi-tenancy allows multiple customers to share an application or infrastructure. Isolation can be logical, schema-based or database-per-tenant.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Define tenant identity propagation, authorization, noisy-neighbour controls, quotas, encryption boundaries and tenant-specific recovery needs.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Filtering by tenant in application code alone is vulnerable to missing predicates and data leaks.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Compare shared-table and database-per-tenant models for a SaaS product.</p>\n</div></div>"
    },
    {
      "id": "topic-093",
      "order": 105,
      "title": "Search architecture",
      "kind": "topic",
      "partNumber": 10,
      "topicNumber": 3,
      "category": "CHAPTER 10 · TOPIC 03",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 10 · TOPIC 03</div><h2>Search architecture</h2><p class=\"lead\">Search systems build an index optimized for retrieval and relevance, often asynchronously from the source of truth. Search results may be stale by design.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Define indexing pipeline, analyzer, tokenization, ranking, filters, freshness target and reindex strategy. Keep authoritative writes in the primary domain store.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Treating a search index as the source of truth makes rebuilds and consistency difficult.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Design catalogue search with filters, typo tolerance and eventual indexing.</p>\n</div></div>"
    },
    {
      "id": "topic-094",
      "order": 106,
      "title": "Recommendation systems",
      "kind": "topic",
      "partNumber": 10,
      "topicNumber": 4,
      "category": "CHAPTER 10 · TOPIC 04",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 10 · TOPIC 04</div><h2>Recommendation systems</h2><p class=\"lead\">Recommendation systems generate candidates, rank them and apply business constraints. The serving path must meet latency and freshness requirements.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Separate offline feature generation, candidate retrieval, ranking and post-processing. Log impressions and outcomes to support evaluation.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A model score without exposure logging cannot reliably explain product performance.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Design a recommendation API with cached candidates and a bounded ranking budget.</p>\n</div></div>"
    },
    {
      "id": "topic-095",
      "order": 107,
      "title": "Big data processing",
      "kind": "topic",
      "partNumber": 10,
      "topicNumber": 5,
      "category": "CHAPTER 10 · TOPIC 05",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 10 · TOPIC 05</div><h2>Big data processing</h2><p class=\"lead\">Big data systems process datasets too large or fast for one machine or conventional transaction path. Batch and stream processing offer different latency and complexity profiles.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Choose batch, micro-batch or streaming based on freshness and correctness needs. Plan partitioning, checkpointing, replay, late data and schema evolution.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Exactly-once claims can hide duplicate external side effects or non-deterministic transformations.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Compare a nightly batch report with a continuously updated fraud signal.</p>\n</div></div>"
    },
    {
      "id": "topic-096",
      "order": 108,
      "title": "Stream processing and windows",
      "kind": "topic",
      "partNumber": 10,
      "topicNumber": 6,
      "category": "CHAPTER 10 · TOPIC 06",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 10 · TOPIC 06</div><h2>Stream processing and windows</h2><p class=\"lead\">Stream processors operate on unbounded event flows. Event time, processing time, watermarks and windows define how late and out-of-order data is handled.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Choose tumbling, sliding or session windows. Define allowed lateness, state retention, checkpointing and correction strategy.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Processing-time aggregation can misrepresent events that arrive late or out of order.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Calculate five-minute purchase totals when events can arrive two minutes late.</p>\n</div></div>"
    },
    {
      "id": "topic-097",
      "order": 109,
      "title": "Globally unique identifiers",
      "kind": "topic",
      "partNumber": 10,
      "topicNumber": 7,
      "category": "CHAPTER 10 · TOPIC 07",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 10 · TOPIC 07</div><h2>Globally unique identifiers</h2><p class=\"lead\">Distributed identifiers must balance uniqueness, sortability, generation cost, index locality and information leakage. UUIDs, random IDs and time-based IDs have different properties.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Choose an identifier scheme based on coordination needs and database behaviour. Consider clock drift, collision probability, shard bits and exposure of creation time.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A sequential ID can reveal business volume; random IDs can reduce index locality.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Choose an ID strategy for globally distributed order creation.</p>\n</div></div>"
    },
    {
      "id": "topic-098",
      "order": 110,
      "title": "Distributed rate limiting",
      "kind": "topic",
      "partNumber": 10,
      "topicNumber": 8,
      "category": "CHAPTER 10 · TOPIC 08",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 10 · TOPIC 08</div><h2>Distributed rate limiting</h2><p class=\"lead\">A distributed limiter enforces a quota across many application instances. The algorithm must define the consistency and latency of shared counters.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Use atomic Redis scripts, gateway-native policies or approximate local limits with reconciliation. Partition by identity and protect the limiter itself.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A single global counter can become a hot key and a new critical dependency.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Design a 1,000-request/minute customer quota across 20 API pods.</p>\n</div></div>"
    },
    {
      "id": "topic-099",
      "order": 111,
      "title": "Cost-aware architecture",
      "kind": "topic",
      "partNumber": 10,
      "topicNumber": 9,
      "category": "CHAPTER 10 · TOPIC 09",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 10 · TOPIC 09</div><h2>Cost-aware architecture</h2><p class=\"lead\">Architecture cost includes compute, storage, network egress, managed services, support, engineering time and operational risk. Cost should be tied to product value and workload.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Measure cost per request, tenant or transaction. Set budgets, use lifecycle policies, right-size pools and compare managed versus self-operated options.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>Premature optimization can increase engineering cost more than infrastructure savings.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Estimate monthly cost drivers for an image-processing platform.</p>\n</div></div>"
    },
    {
      "id": "topic-100",
      "order": 112,
      "title": "Design review and evolution",
      "kind": "topic",
      "partNumber": 10,
      "topicNumber": 10,
      "category": "CHAPTER 10 · TOPIC 10",
      "safeHtml": "<div class=\"sd-topic-body\"><div class=\"topic-kicker\">CHAPTER 10 · TOPIC 10</div><h2>Design review and evolution</h2><p class=\"lead\">A design review tests whether the proposed system meets requirements and can be operated and evolved. It should expose assumptions before they become expensive commitments.</p><div class=\"section\">\n<h3>How to reason about it</h3>\n<p>Review critical paths, data ownership, failure handling, capacity, security, observability, migrations and rollback. Record open questions with owners.</p>\n</div><div class=\"section\">\n<h3>Failure mode to watch</h3>\n<p>A diagram-only review rewards presentation quality instead of engineering completeness.</p>\n</div><div class=\"exercise\">\n<span>ENGINEERING EXERCISE</span>\n<p>Review a service design and produce the five highest-risk unanswered questions.</p>\n</div></div>"
    },
    {
      "id": "field-guide",
      "order": 113,
      "title": "A repeatable system design method",
      "kind": "backmatter",
      "partNumber": null,
      "topicNumber": null,
      "category": "END MATTER · FIELD GUIDE",
      "safeHtml": "<div class=\"sd-endmatter\">\n<div class=\"overline\">FIELD GUIDE</div>\n<h2>A repeatable system design method</h2>\n<ol>\n<li><strong>Clarify the problem.</strong> Identify users, workflows, constraints and what is out of scope.</li>\n<li><strong>Quantify the workload.</strong> Estimate reads, writes, peak traffic, data growth and latency targets.</li>\n<li><strong>Define the contracts.</strong> Specify APIs, events, ownership, identity and error semantics.</li>\n<li><strong>Draw the critical path.</strong> Trace a request from entry point through compute, storage and dependencies.</li>\n<li><strong>Choose data ownership.</strong> Identify the source of truth, consistency requirements and recovery path.</li>\n<li><strong>Design for failure.</strong> Add deadlines, bounded retries, idempotency, isolation and graceful degradation.</li>\n<li><strong>Plan operations.</strong> Define SLOs, dashboards, alerts, runbooks, deployments and disaster recovery.</li>\n<li><strong>Review trade-offs.</strong> Record alternatives, costs, risks and the evidence that would change the design.</li>\n</ol>\n<h2 style=\"margin-top:45px\">The final review checklist</h2>\n<ul>\n<li>Can every critical data item be traced to an authoritative owner?</li>\n<li>Are all synchronous calls bounded by explicit deadlines?</li>\n<li>Can retries create duplicate business effects?</li>\n<li>What happens when a queue, cache, database or region is unavailable?</li>\n<li>Are capacity limits, hot keys and noisy neighbours understood?</li>\n<li>Can operators detect, mitigate and recover from the most likely failures?</li>\n<li>Can the system be deployed and rolled back while old and new versions coexist?</li>\n<li>Are privacy, authorization, retention and audit requirements addressed?</li>\n</ul>\n<p style=\"margin-top:55px;border-top:1px solid var(--line);padding-top:15px\">System design is not the art of adding more components. It is the discipline of making the smallest set of clear, defensible decisions that satisfies the problem — and remains understandable when reality disagrees with the plan.</p>\n</div>"
    }
  ]
};
