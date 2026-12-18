window.DASH = {
 "built": "2026-12-18 13:25",
 "private": true,
 "course": {
  "name": "CSC 3453 001 — Operating Systems",
  "term": "Winter 26-27",
  "meets": "MWF 2:00–3:15 PM · IESB 216",
  "canvas": "https://canvas.latech.edu/courses/33873",
  "office": "NETH 247 · MW 11–12:30, TR 10–1:30"
 },
 "links": [
  {
   "label": "Canvas course",
   "url": "https://canvas.latech.edu/courses/33873"
  },
  {
   "label": "Reading Schedule (Canvas)",
   "url": "https://canvas.latech.edu/courses/33873/pages/reading-schedule"
  },
  {
   "label": "Modules",
   "url": "https://canvas.latech.edu/courses/33873/modules"
  },
  {
   "label": "Gradebook",
   "url": "https://canvas.latech.edu/courses/33873/gradebook"
  },
  {
   "label": "Course notes (source site)",
   "url": "https://nmorgan505.github.io/CSC345/"
  }
 ],
 "grading": [
  {
   "name": "Attendance",
   "weight": 5.0
  },
  {
   "name": "Homework",
   "weight": 5.0
  },
  {
   "name": "Lab Reports",
   "weight": 5.0
  },
  {
   "name": "Reading Checks",
   "weight": 10.0
  },
  {
   "name": "Project",
   "weight": 15.0
  },
  {
   "name": "Midterm",
   "weight": 25.0
  },
  {
   "name": "Final",
   "weight": 35.0
  }
 ],
 "format": [
  "Before class: students read that day's Reading page on Canvas.",
  "2:00: Reading Check (5 min; 7 min on Days 5 and 6).",
  "About 10 min clearing up misses, then a hands-on lab.",
  "Lab reports due 11:59 PM the day of the lab."
 ],
 "open_items": [
  "Missed-reading-check policy (drop lowest N?) not decided.",
  "Reading checks after Reading 08 (Day 10 onward) not created.",
  "Lab handouts after Lab 04 not written.",
  "OS Security notes (Days 26–27) not written.",
  "Exams are still 60% of the grade; revisit next quarter."
 ],
 "breaks": [
  {
   "after": 8,
   "label": "Christmas break, Dec 21 &ndash; Jan 3"
  },
  {
   "after": 14,
   "label": "MLK Day, Mon Jan 18 (no class)"
  },
  {
   "after": 22,
   "label": "Mardi Gras, Feb 8 &ndash; 10 (no class)"
  }
 ],
 "days": [
  {
   "n": 1,
   "date": "Wed 12/2",
   "iso": "2026-12-02",
   "topic": "Operating System Overview",
   "headline": "Housekeeping and course format",
   "reading": {
    "page": {
     "title": "Reading 01 (Wed 12/2 - Fri 12/4): Operating System Overview",
     "url": "https://canvas.latech.edu/courses/33873/pages/reading-01-wed-12-slash-2-fri-12-slash-4-operating-system-overview",
     "published": true
    },
    "minutes": 70,
    "sections": [
     "L01: Introduction",
     "L01: OS Services and Evolution",
     "L01: History of Operating Systems",
     "L01: The Process",
     "L01: The Memory Hierarchy",
     "L01: OS Responsibilities",
     "L01: Fault Tolerance",
     "L01: Lesson 01 Review Questions"
    ],
    "focus": [
     "Describe the three roles an OS plays (referee, magician, and glue) and give an example of each.",
     "Explain the difference between multiprogramming and multiprocessing.",
     "What is the difference between a program and a process?",
     "What is the principle of locality, and why does it make the memory hierarchy (and cache memory) effective?"
    ],
    "inclass": "Introduction through History: short lecture on Wed 12/9.",
    "review_only": true
   },
   "points": [
    "Syllabus, grading weights, the read &rarr; check &rarr; apply format.",
    "Bring a laptop every class; Linux through WSL (Mac: Multipass).",
    "Two OS Comparison Project assigned (due Fri 2/26)."
   ],
   "timeline": [
    [
     "2:00",
     "Housekeeping and syllabus"
    ],
    [
     "2:40",
     "Course format and WSL setup expectations"
    ],
    [
     "3:05",
     "Project overview"
    ]
   ],
   "notes": [
    "Lesson 01 was not lectured here; it was split across Days 4&ndash;6."
   ],
   "assigned": [
    "Two OS Comparison Project"
   ]
  },
  {
   "n": 2,
   "date": "Fri 12/4",
   "iso": "2026-12-04",
   "topic": "(Lesson 01 moved to Days 4&ndash;6)",
   "headline": "(Instructor out sick)",
   "points": [
    "No lecture. Lesson 01 moved to Days 4&ndash;6."
   ],
   "notes": [
    "Last day for Drop/Add."
   ],
   "assigned": []
  },
  {
   "n": 3,
   "date": "Mon 12/7",
   "iso": "2026-12-07",
   "topic": "The Process Model, PCB, and Process States",
   "headline": "Processes, the PCB, and the five-state model (Lab 01 with a substitute)",
   "reading": {
    "page": {
     "title": "Reading 03 (Mon 12/7): The Process Model, PCB, and Process States",
     "url": "https://canvas.latech.edu/courses/33873/pages/reading-03-mon-12-slash-7-the-process-model-pcb-and-process-states",
     "published": true
    },
    "minutes": 25,
    "sections": [
     "L02: The Process Model",
     "L02: The Process Control Block",
     "L02: Process States"
    ],
    "focus": [
     "Name the four memory sections of a process (text, data, heap, stack) and what each one holds.",
     "What are the three general categories of information in a PCB? Give two examples of each.",
     "Draw the five-state process model and label every transition with the event that causes it.",
     "Why is there no transition directly from Blocked to Running?"
    ],
    "inclass": "<b>Lab 01:</b> set up Linux on your laptop with WSL, then watch real processes change state with <code>ps</code>. <b>Bring your laptop.</b>",
    "review_only": false
   },
   "check": {
    "name": "Reading Check 03 (Mon 12/7)",
    "url": "https://canvas.latech.edu/courses/33873/assignments/340080",
    "published": true,
    "due": "2026-12-09T23:59",
    "questions": 3,
    "opens": "2026-12-07T14:00",
    "minutes": 5
   },
   "lab_page": {
    "title": "Lab 01 (Mon 12/7): Linux Setup with WSL and Process States",
    "url": "https://canvas.latech.edu/courses/33873/pages/lab-01-mon-12-slash-7-linux-setup-with-wsl-and-process-states",
    "published": true
   },
   "lab_assignment": {
    "name": "Lab 01: Linux Setup and Process States",
    "url": "https://canvas.latech.edu/courses/33873/assignments/340083",
    "published": true,
    "due": "2026-12-07T23:59"
   },
   "points": [
    "Instructor out sick; students did Lab 01 on their own.",
    "Reading Check 03 window was extended; 32 of 33 took it."
   ],
   "notes": [
    "30 of 33 submitted Lab 01."
   ],
   "keys": [
    "Lab 01 Q1: first line of gcc --version (version varies by Ubuntu release).",
    "Q2: process identification. The PPID of ps is the PID of bash (the shell forked it).",
    "Q3: bash shows S (sleeping) = Blocked; it is waiting for its child (ps) to finish.",
    "Q4: R while computing, S while waiting. Ready&rarr;Running (Dispatch), Running&rarr;Blocked (Event wait: sleep()), Blocked&rarr;Ready (Event occurs: timer), Running&rarr;Exit (Release); New&rarr;Ready (Admit) at start.",
    "Q5: no. TIME is CPU time; a blocked process uses no CPU, so it stays flat while sleeping.",
    "Q6: no. About 50% each means they take turns: Running&rarr;Ready (Timeout, timer interrupt/preemption) and Ready&rarr;Running (Dispatch).",
    "Q7: Ready and Running. They switch many times a second, so the difference is stale instantly; both mean \"wants the CPU, not blocked\".",
    "Finished early: 3 hogs on core 0 &asymp; 33% each; without taskset they spread across cores at ~100% each (parallel)."
   ],
   "assigned": [],
   "due": [
    "Lab 01: Linux Setup and Process States"
   ]
  },
  {
   "n": 4,
   "date": "Wed 12/9",
   "iso": "2026-12-09",
   "topic": "Suspension, the Process Image, and Process Creation",
   "headline": "Lesson 01 core lecture, Lab 01 debrief, Lab 02",
   "reading": {
    "page": {
     "title": "Reading 04 (Wed 12/9): Suspension, the Process Image, and Process Creation",
     "url": "https://canvas.latech.edu/courses/33873/pages/reading-04-wed-12-slash-9-suspension-the-process-image-and-process-creation",
     "published": true
    },
    "minutes": 25,
    "sections": [
     "L02: Suspended Processes",
     "L02: The Process Image and OS Tables",
     "L02: Process Creation and Termination"
    ],
    "focus": [
     "What is swapping, and why does it usually improve performance even though it is an I/O operation?",
     "Explain the difference between Blocked/Suspend and Ready/Suspend. How does a process move from one to the other?",
     "What is the difference between the PCB and the process image?",
     "List the five steps the OS takes to create a new process."
    ],
    "inclass": "Short lecture on Lesson 01 (Introduction, OS Services and Evolution, History). Then <b>Lab 02:</b> find a process's PCB information in <code>/proc</code>; suspending and resuming a process (Part B) is finished at home.",
    "review_only": false
   },
   "lab_page": {
    "title": "Lab 02 (Wed 12/9): /proc and Suspended Processes",
    "url": "https://canvas.latech.edu/courses/33873/pages/lab-02-wed-12-slash-9-slash-proc-and-suspended-processes",
    "published": true
   },
   "lab_assignment": {
    "name": "Lab 02: /proc and Suspended Processes",
    "url": "https://canvas.latech.edu/courses/33873/assignments/340084",
    "published": true,
    "due": "2026-12-09T23:59"
   },
   "activity": {
    "name": "Lab 02: /proc and Suspended Processes",
    "handout": true,
    "summary": "Map /proc/&lt;pid&gt;/status fields to PCB categories; suspend and resume a process.",
    "parts": [
     "A (in class): PCB through /proc",
     "B (at home): Ctrl-Z / kill -STOP / kill -CONT",
     "C (optional): parent chain to PID 1"
    ]
   },
   "points": [
    "<b>OS roles:</b> referee (shares resources), magician (illusions like virtual memory), glue (common services).",
    "<b>Evolution:</b> serial &rarr; simple batch (monitor overhead) &rarr; multiprogrammed batch &rarr; time sharing.",
    "<b>Utilization example:</b> read 15&micro;s, compute 1&micro;s, write 15&micro;s &rArr; CPU busy 1/31 &asymp; 3.2%. Multiprogramming fills the I/O waits.",
    "<b>Multiprogramming vs multiprocessing:</b> interleaving on one CPU vs. several CPUs.",
    "<b>Program vs process:</b> passive file vs. active execution with its own context."
   ],
   "debrief": [
    "Preempted CPU hog is <b>Ready</b>, not Blocked; <code>R</code> covers Ready <i>and</i> Running.",
    "The shell is <b>Blocked</b> while <code>ps</code> runs (waiting for its child).",
    "<code>TIME</code> is CPU time, not wall-clock time; it stops growing while sleeping.",
    "Name transitions by event: Admit, Dispatch, Timeout, Event wait, Event occurs, Release.",
    "Questions raised: how the scheduler picks the next process (Lesson 04), time-slice length, <code>D</code> state = uninterruptible sleep (disk I/O), <code>-Wall</code> = compiler warnings."
   ],
   "timeline": [
    [
     "2:00",
     "No reading check (Check 04 was deleted)"
    ],
    [
     "2:05",
     "Lesson 01 core lecture (Introduction, Services and Evolution, History)"
    ],
    [
     "2:25",
     "Lab 01 debrief"
    ],
    [
     "2:35",
     "Lab 02 Part A"
    ],
    [
     "3:10",
     "Assign HW1; Part B at home"
    ]
   ],
   "notes": [
    "Homework 1 assigned (now due Mon 12/21).",
    "29 of 33 submitted Lab 02."
   ],
   "keys": [
    "Lab 02 Q1: Name/Pid/PPid/Uid = identification; State, Threads, VmRSS, context-switch counts, SigBlk = process control info (processor state = saved registers, not shown).",
    "Q2: fds 0/1/2 &rarr; the terminal (/dev/pts/N); file tables.",
    "Q3: no PC/registers in status; while running they live in the CPU and are saved to the PCB on a switch.",
    "Q4: no progress while stopped; resumes where it left off (context saved).",
    "Q5: matches: not available, may be waiting, placed by an agent (user/shell), stays until told to continue.",
    "Q6: VmRSS unchanged &rArr; not swapped &rArr; not the textbook Suspend states.",
    "Q7: bash &rarr; Relay &rarr; SessionLeader &rarr; init-systemd &rarr; systemd (WSL); interactive logon; system initialization."
   ],
   "assigned": [
    "Homework 1"
   ],
   "due": [
    "Lab 02: /proc and Suspended Processes"
   ]
  },
  {
   "n": 5,
   "date": "Fri 12/11",
   "iso": "2026-12-11",
   "topic": "Interrupts, Context Switches, and fork()",
   "headline": "Interrupts, context switches, fork() &mdash; Lab 03",
   "reading": {
    "page": {
     "title": "Reading 05 (Fri 12/11): Interrupts, Context Switches, and fork()",
     "url": "https://canvas.latech.edu/courses/33873/pages/reading-05-fri-12-slash-11-interrupts-context-switches-and-fork",
     "published": true
    },
    "minutes": 30,
    "sections": [
     "L02: Interrupts, the Kernel, and Context Switches",
     "L02: Process Creation in Unix",
     "L01: The Process",
     "L01: The Memory Hierarchy"
    ],
    "focus": [
     "Distinguish between an interrupt, a trap, and a supervisor call.",
     "What is the difference between a mode switch and a process (context) switch? Which is more expensive, and why?",
     "What does <code>fork()</code> return to the parent? To the child? On failure?",
     "What is a zombie process, and how does <code>wait()</code> prevent one?",
     "From Lesson 01: What is the principle of locality, and why does it make the memory hierarchy (and cache memory) effective?"
    ],
    "inclass": "<b>Lab 03:</b> predict, run, and explain <code>fork()</code> programs; create a zombie process and then fix it.",
    "review_only": false
   },
   "check": {
    "name": "Reading Check 05 (Fri 12/11)",
    "url": "https://canvas.latech.edu/courses/33873/assignments/340082",
    "published": true,
    "due": "2026-12-11T15:30",
    "questions": 5,
    "opens": "2026-12-11T14:00",
    "minutes": 7
   },
   "lab_page": {
    "title": "Lab 03 (Fri 12/11): fork(), Zombies, and Orphans",
    "url": "https://canvas.latech.edu/courses/33873/pages/lab-03-fri-12-slash-11-fork-zombies-and-orphans",
    "published": true
   },
   "lab_assignment": {
    "name": "Lab 03: fork(), Zombies, and Orphans",
    "url": "https://canvas.latech.edu/courses/33873/assignments/340085",
    "published": true,
    "due": "2026-12-11T23:59"
   },
   "activity": {
    "name": "Lab 03: fork(), Zombies, and Orphans",
    "handout": true,
    "summary": "Predict-then-run fork() puzzles, zombie + fix with wait(), orphan, buggy 3-children loop.",
    "parts": [
     "A: notes example, run 5 times",
     "B: p1&ndash;p4 predictions",
     "C: zombie and orphan",
     "D: three.c bug hunt"
    ]
   },
   "points": [
    "<b>Three ways the OS gets control:</b> interrupt (timer, I/O), trap (divide by zero), supervisor call (open(), fork()). fork() itself is a system call.",
    "<b>Mode switch vs process switch:</b> every syscall is a mode switch; only some cause a process switch. Process switch = 7 steps, pure overhead.",
    "<b>fork() returns</b> &gt;0 to parent, 0 to child, &lt;0 on failure. Run order is not guaranteed.",
    "<b>Lesson 01 tie-in:</b> after fork() there is one program and two processes. Locality: temporal vs spatial."
   ],
   "debrief": [
    "PCB categories: \"processor state information\" is only saved registers (PC, SP, flags). State/Threads/VmRSS/context switches are process control info.",
    "Stopped (T) is not textbook Suspend: it stays in RAM (VmRSS unchanged).",
    "Good catch to show: the counter printed immediately after resume because its sleep() timer fired while stopped &mdash; event occurs during suspension (Blocked/Suspend &rarr; Ready/Suspend).",
    "Voluntary vs nonvoluntary context switches = blocked itself vs preempted.",
    "One student asked whether the same agent must resume a stopped process (any process with permission can send SIGCONT)."
   ],
   "timeline": [
    [
     "2:00",
     "Reading Check 05 (7 min, 5 questions)"
    ],
    [
     "2:07",
     "Lab 02 debrief"
    ],
    [
     "2:13",
     "Reading 05 bridge: interrupts, mode vs process switch, fork() returns"
    ],
    [
     "2:20",
     "Lab 03"
    ],
    [
     "3:10",
     "Reminders: Monday reading is long; HW1 due Mon 12/21; Lab 03 due tonight"
    ]
   ],
   "notes": [
    "Reading 05 includes Lesson 01: The Process, The Memory Hierarchy.",
    "Lab 03 due 11:59 PM."
   ],
   "keys": [
    "Q1: order varies; enforce with wait().",
    "Q2 p1: 4 lines; P&rarr;C1, then P&rarr;C2 and C1&rarr;C3.",
    "Q3 p2: 8 lines; 2^n.",
    "Q4 p3: separate copies at the same virtual address (preview of virtual memory).",
    "Q5 p4: \"AB\" twice; unflushed stdout buffer copied by fork().",
    "Q6: child shows Z/&lt;defunct&gt;; PCB + exit status kept for the parent.",
    "Q7: wait() reaps it; parent Blocked while child runs.",
    "Q8: adopted by init/systemd (WSL may show its own init); someone must reap the exit status.",
    "Q9: 7 children in a terminal (piping shows ~12 lines due to buffering).",
    "Q10: add return 0; (or exit(0);) after the child printf."
   ],
   "assigned": [],
   "due": [
    "Lab 03: fork(), Zombies, and Orphans"
   ]
  },
  {
   "n": 6,
   "date": "Mon 12/14",
   "iso": "2026-12-14",
   "topic": "Processes vs. Threads and Multicore",
   "headline": "Processes vs threads, multicore; finish Lesson 01",
   "reading": {
    "page": {
     "title": "Reading 06 (Mon 12/14): Processes vs. Threads and Multicore",
     "url": "https://canvas.latech.edu/courses/33873/pages/reading-06-mon-12-slash-14-processes-vs-threads-and-multicore",
     "published": true
    },
    "minutes": 50,
    "sections": [
     "L03: Multiprogramming and CPU Utilization",
     "L03: Processes and Threads",
     "L03: Multicore Programming",
     "L03: Thread States and Synchronization",
     "L01: OS Responsibilities",
     "L01: Fault Tolerance"
    ],
    "focus": [
     "Using the model CPU utilization = 1 &minus; p<sup>n</sup>, explain what p and n represent.",
     "What does every thread in a process share, and what does each thread have of its own?",
     "Explain the difference between concurrency and parallelism. Can a single-core system be parallel?",
     "Which states does a thread have, and why does a thread usually not have a Suspend state?",
     "From Lesson 01: Define the three parts of the CIA triad. A system has an MTTF of 500 hours and an MTTR of 5 hours; what is its availability?"
    ],
    "inclass": "<b>Lab 04:</b> measure speedup by running the same CPU-bound job with 1, 2, 4, and 8 threads, then force it onto one core to see concurrency without parallelism. <b>Bring your laptop.</b>",
    "review_only": false
   },
   "check": {
    "name": "Reading Check 06 (Mon 12/14)",
    "url": "https://canvas.latech.edu/courses/33873/assignments/340088",
    "published": true,
    "due": "2026-12-14T14:07",
    "questions": 5,
    "opens": "2026-12-14T14:00",
    "minutes": 7
   },
   "lab_page": {
    "title": "Lab 04 (Mon 12/14): Thread Speedup on a Multicore Machine",
    "url": "https://canvas.latech.edu/courses/33873/pages/lab-04-mon-12-slash-14-thread-speedup-on-a-multicore-machine",
    "published": true
   },
   "lab_assignment": {
    "name": "Lab 04: Thread Speedup",
    "url": "https://canvas.latech.edu/courses/33873/assignments/342111",
    "published": true,
    "due": "2026-12-14T23:59"
   },
   "activity": {
    "name": "Lab 04: Thread Speedup on a Multicore Machine",
    "handout": true,
    "summary": "Prime-counting program (code provided) run with 1/2/4/8/nproc threads; ps -L; real vs user time; taskset onto one core; block vs stride balance.",
    "parts": [
     "A: nproc, compile (expect 1857859 primes)",
     "B: speedup table",
     "C: ps -L threads; time real vs user",
     "D: taskset -c 0 (concurrency, not parallelism)",
     "E: block vs stride split (balance)"
    ]
   },
   "points": [
    "<b>CPU utilization = 1 &minus; p<sup>n</sup>:</b> 8 GB example (p = 0.8): 3 processes 48.8%, 7 &rarr; 79%, 11 &rarr; 91.4%. Diminishing returns.",
    "<b>Process = unit of resource ownership; thread = unit of dispatching.</b> Threads share code, data, open files; each has its own PC, registers, stack.",
    "Thread benefits: faster create/terminate, faster switch, cheaper communication.",
    "<b>Concurrency vs parallelism:</b> a single core can be concurrent but not parallel. Data vs task parallelism. Amdahl's Law.",
    "Threads have Ready/Running/Blocked but no Suspend (suspension is per address space).",
    "<b>Lesson 01:</b> CIA triad; fairness / differential responsiveness / efficiency; availability = MTTF/(MTTF+MTTR); permanent vs transient vs intermittent faults; spatial / temporal / information redundancy."
   ],
   "debrief": [
    "Process trees were the weak spot: several drew each fork as splitting into <i>two new</i> children (4 processes drawn as 7 boxes). Redraw with the parent staying on its own line; each fork adds one child.",
    "One student wrote n &times; 2 instead of 2<sup>n</sup>.",
    "p3: most explained the <code>if (pid == 0)</code> branch but not why the addresses match. Add: separate virtual address spaces.",
    "\"Who is Relay?\" On WSL the per-session init (Relay) adopts orphans; on plain Linux it is PID 1 or the nearest subreaper.",
    "One student ran p1 thousands of times and occasionally saw the child first: good story for \"the scheduler decides.\"",
    "Fix for three.c: <code>break;</code> is as valid as <code>return 0;</code> (<code>exit(0)</code> also needs <code>&lt;stdlib.h&gt;</code>). Changing the loop to <code>i &lt; 2</code> is not the fix."
   ],
   "notes": [
    "Reading Check 06 is 7 minutes, 5 questions (2 on Lesson 01).",
    "Reading 06 is long (~45 min) because it finishes Lesson 01.",
    "Lab 04 due 11:59 PM."
   ],
   "practice": [
    {
     "q": "A computer has 16 GB of memory. The OS uses 4 GB and each process needs 3 GB. Processes wait for I/O 75% of the time. What is the CPU utilization? What if memory doubles to 32 GB?",
     "a": "16 GB: (16 &minus; 4)/3 = 4 processes &rArr; 1 &minus; 0.75<sup>4</sup> &asymp; 1 &minus; 0.316 = <b>68%</b>. 32 GB: (32 &minus; 4)/3 = 9 processes &rArr; 1 &minus; 0.75<sup>9</sup> &asymp; 1 &minus; 0.075 = <b>92.5%</b>. Doubling memory helped a lot here, but each extra process helps less than the last."
    },
    {
     "q": "Your laptop has 8 cores. The prime counter takes 12 s with 1 thread and 2 s with 8 threads. What is the speedup, and why isn't it 8?",
     "a": "Speedup = 12 / 2 = <b>6&times;</b>. The run is only as fast as its slowest thread (block split = uneven work), there is serial work (creating/joining threads, adding up counts), and other processes share the cores. That is the balance challenge plus Amdahl&rsquo;s Law."
    },
    {
     "q": "In the lab each thread counted into its own struct. What could go wrong if all threads did <code>total += is_prime(n)</code> on one shared variable?",
     "a": "A race condition: <code>total += &hellip;</code> is load, add, store, so two threads can read the same old value and one update is lost. The total would come out too small and change from run to run. Fixing that needs synchronization (Concurrency lesson, Jan 20)."
    },
    {
     "q": "Concurrent, parallel, both, or neither? (a) 4 threads pinned to core 0 (b) 4 threads on 4 cores (c) one single-threaded program on a 16-core laptop",
     "a": "(a) <b>concurrent only</b>: they take turns on one core. (b) <b>both</b>. (c) <b>neither</b> within that program: there is only one stream of execution."
    },
    {
     "q": "Which of these do threads in the same process share? Stack, global variables, program counter, open files, registers.",
     "a": "Shared: <b>global variables, open files</b> (and the code). Each thread has its own <b>stack, program counter, registers</b>."
    },
    {
     "q": "Lesson 01: A server averages 2,000 hours between failures and 4 hours to repair. What is its availability? Retrying a failed disk read is which kind of redundancy, and would it help after a head crash?",
     "a": "A = 2000 / (2000 + 4) &asymp; <b>99.8%</b>. Retrying is <b>temporal redundancy</b>. It helps with temporary faults but <b>not</b> a head crash, which is permanent; that needs spatial redundancy (a backup disk, RAID)."
    }
   ],
   "keys": [
    "Lab 04 Q1: nproc varies by laptop (often 8&ndash;16 logical cores under WSL).",
    "Q2: times drop as threads increase up to about nproc; speedup is less than the thread count (e.g. ~2.5&times; with 4 threads in testing).",
    "Q3: stops improving around nproc. Extra threads have no free core, so they just take turns (concurrency, not parallelism), plus creation overhead. Hyperthreaded \"cores\" give less than a full core.",
    "Q4: same PID on every row (one process owns the resources); different LWP (thread IDs) and often different PSR (cores). Threads share the address space, globals, open files; each has its own stack, registers, PC and is scheduled separately.",
    "Q5: user &gt; real (about 3&times; real with 4 threads in testing): CPU time from several cores added up, so the threads really ran at the same time.",
    "Q6: pinned to one core it takes about as long as 1 thread (3.7 s vs 3.6 s in testing, vs 1.45 s on all cores). Concurrent but not parallel.",
    "Q7: thread 0 (smallest numbers) finishes first, the last thread last. is_prime tries divisors up to &radic;n, so bigger numbers cost more per check.",
    "Q8: stride usually finishes a bit faster and all threads finish together (balanced work). Total time = slowest thread, which is the balance challenge."
   ],
   "assigned": [],
   "due": [
    "Lab 04: Thread Speedup"
   ]
  },
  {
   "n": 7,
   "date": "Wed 12/16",
   "iso": "2026-12-16",
   "topic": "No class (canceled)",
   "headline": "No class (canceled)",
   "points": [
    "Class canceled. Reading 07, Reading Check 07, and the pthreads activity moved to Fri 12/18; every later topic moved one class."
   ],
   "timeline": [
    [
     "2:00",
     "No class"
    ]
   ],
   "assigned": []
  },
  {
   "n": 8,
   "date": "Fri 12/18",
   "iso": "2026-12-18",
   "topic": "Thread Implementations and Pthreads",
   "headline": "Thread implementations and Pthreads",
   "reading": {
    "page": {
     "title": "Reading 07 (Fri 12/18): Thread Implementations and Pthreads",
     "url": "https://canvas.latech.edu/courses/33873/pages/reading-07-fri-12-slash-18-thread-implementations-and-pthreads",
     "published": true
    },
    "minutes": 30,
    "sections": [
     "L03: User-Level and Kernel-Level Threads",
     "L03: Thread Libraries and Pthreads",
     "L03: Fork-Join Parallelism",
     "L03: Threading Issues"
    ],
    "focus": [
     "Compare user-level and kernel-level threads. Give two advantages and one disadvantage of each.",
     "Why does a blocking system call in a pure ULT system block the whole process?",
     "What do <code>pthread_create</code>, <code>pthread_join</code>, and <code>pthread_exit</code> do?",
     "In the \"several threads with arguments\" example, why is each thread passed <code>&amp;ids[i]</code> instead of <code>&amp;i</code>?"
    ],
    "inclass": "<b>Lab 05:</b> write and fix pthreads code: create and join threads, fix the <code>&amp;i</code> bug, finish a fork-join sum, and see what fork() does to threads. Part C is the Homework 2 pattern. <b>Bring your laptop.</b>",
    "review_only": false
   },
   "check": {
    "name": "Reading Check 07 (Fri 12/18)",
    "url": "https://canvas.latech.edu/courses/33873/assignments/340089",
    "published": true,
    "due": "2026-12-18T14:05",
    "questions": 3,
    "opens": "2026-12-18T14:00",
    "minutes": 5
   },
   "lab_page": {
    "title": "Lab 05 (Fri 12/18): Pthreads from Scratch",
    "url": "https://canvas.latech.edu/courses/33873/pages/lab-05-fri-12-slash-18-pthreads-from-scratch",
    "published": false
   },
   "lab_assignment": {
    "name": "Lab 05: Pthreads from Scratch",
    "url": "https://canvas.latech.edu/courses/33873/assignments/342491",
    "published": false,
    "due": "2026-12-18T23:59"
   },
   "activity": {
    "name": "Lab 05: Pthreads from Scratch",
    "handout": true,
    "summary": "Create/join threads, fix the &amp;i bug, finish a fork-join sum skeleton (HW2 pattern), see that fork() copies only the calling thread.",
    "parts": [
     "A: hello thread; remove pthread_join",
     "B: &amp;i bug (repeats, missing 0, a 5)",
     "C: sum_threads.c TODOs 1&ndash;3 (prints OK)",
     "D: fork_threads.c (parent 4 threads, child 1)",
     "Extra: shared_total race"
    ]
   },
   "points": [
    "<b>ULT vs KLT:</b> ULT switches cheaply and runs anywhere, but a blocking syscall blocks the whole process and there is no true parallelism. KLT gives parallelism, but each switch is a mode switch.",
    "Jacketing; the combined approach; many-to-one / one-to-one (Linux, Windows) / many-to-many.",
    "<code>pthread_create</code>, <code>pthread_join</code>, <code>pthread_exit</code>; compile with <code>-pthread</code>.",
    "Why pass <code>&amp;ids[i]</code> and not <code>&amp;i</code>.",
    "Fork-join pattern; parallel array sum.",
    "fork() in a multithreaded process copies only the calling thread; locks held by other threads stay locked.",
    "<b>Homework 1</b> (due Mon 12/21, 3 of 33 submitted): fork 3 children that print PID, PPID, PID&sup2;; parent waits for all; then the process-struct simulation. Point back to Lab 03 three.c: the child must <code>return</code>/<code>break</code> or it keeps forking."
   ],
   "debrief": [
    "Speedup is T<sub>1</sub> &divide; T<sub>N</sub> (should be &gt; 1). Two students divided the other way and got 0.57.",
    "<code>user</code> &gt; <code>real</code> means CPU time from several cores added up: threads ran <i>at the same time</i>. A couple read it as \"shared one core\" or \"ran one after another.\"",
    "taskset -c 0 with 4 threads is concurrent only, not \"both concurrent and parallel.\"",
    "Threads do <b>not</b> share a stack or registers (one student said they do).",
    "One 2-core laptop got 31 s for 1 thread vs 8 s for 2: noisy timing. Run each case twice.",
    "Good question: \"Why did stride help more than doubling threads?\" The slowest thread sets the total; balanced work beats extra threads. More threads than cores can still help a little because smaller blocks balance better.",
    "\"How does the C program work?\" Today's reading (pthreads) and Lab 05 answer that."
   ],
   "timeline": [
    [
     "2:00",
     "Reading Check 07 (5 min)"
    ],
    [
     "2:05",
     "Lab 04 debrief and Homework 1 questions (due Mon 12/21)"
    ],
    [
     "2:25",
     "Lab 05: Pthreads from Scratch"
    ],
    [
     "3:10",
     "Wrap-up: HW1 due Mon 12/21, HW2 opens today (due Fri 1/8), have a good break"
    ]
   ],
   "notes": [
    "Moved from Wed 12/16.",
    "Homework 2 assigned.",
    "Last class before break.",
    "Remind: Homework 1 due Mon 12/21 at 11:59 PM.",
    "Lab 05 due 11:59 PM."
   ],
   "practice": [
    {
     "q": "A program uses pure user-level threads. One thread calls <code>read()</code> on a slow disk. What happens to the other threads? What changes with kernel-level threads?",
     "a": "With ULTs the kernel sees one single-threaded process, so the <b>whole process blocks</b> and no other thread runs. With KLTs only that thread blocks; the others keep running, even on other cores."
    },
    {
     "q": "Why is switching between user-level threads cheaper than switching between kernel-level threads?",
     "a": "ULT switches happen inside the process with <b>no mode switch</b> into the kernel; a KLT switch needs a trip into the kernel."
    },
    {
     "q": "What is wrong with <code>for (i = 0; i &lt; 5; i++) pthread_create(&amp;t[i], NULL, f, &amp;i);</code>?",
     "a": "Every thread gets the <b>same pointer</b> to <code>i</code>, which keeps changing; threads read whatever value it has when they run (repeats, missing 0, a 5). Fix: <code>ids[i] = i;</code> and pass <code>&amp;ids[i]</code>."
    },
    {
     "q": "<code>main</code> creates 4 threads and then returns immediately without joining. What happens?",
     "a": "Returning from main <b>ends the whole process</b>, killing threads that have not finished (they may never print). Call <code>pthread_join</code> on each first."
    },
    {
     "q": "A process has 3 threads. One calls <code>fork()</code>. How many threads does the child start with? If the child then calls <code>exec()</code>, how many of the original threads remain?",
     "a": "The child starts with <b>1</b> thread (a copy of the caller). After exec(), <b>none</b>: exec replaces the whole process image."
    },
    {
     "q": "Sketch fork-join pseudocode to sum a 1,000-element array with 4 threads. Would this be worth it for a 10-element array?",
     "a": "Split into 4 ranges of 250; create 4 threads each summing its range into its own slot; join all 4; add the 4 partial sums. For 10 elements, <b>no</b>: creating/joining threads costs more than the work."
    }
   ],
   "keys": [
    "Lab 05 Q1: without join, usually only \"Hello from main!\" prints (19 of 20 runs in testing). Returning from main ends the whole process, so the thread may never run.",
    "Q2: e.g. \"1 2 3 5 5\": repeats, no 0, a 5. Every thread gets the same pointer &amp;i; by the time a thread reads it the loop has moved on (i is 5 after the loop).",
    "Q3: give each thread its own int: int ids[NUM_THREADS]; ids[i] = i; pass &amp;ids[i] (or malloc one int per thread).",
    "Q4: TODO1 for (long long n = t-&gt;start; n &lt;= t-&gt;end; n++) t-&gt;sum += n;  TODO2 pthread_create(&amp;tid[i], NULL, partial_sum, &amp;task[i]);  TODO3 pthread_join(tid[i], NULL); total += task[i].sum;  Expected 5000000050000000.",
    "Q5: each thread writes only its own task[i].sum, and main reads it only after pthread_join(tid[i]) returns, so nothing is shared while threads run.",
    "Q6: parent 4 threads (main + 3), child 1: Linux fork() copies only the calling thread. A lock another thread held at fork time stays locked forever in the child.",
    "Extra: shared_total is right with 1 thread but WRONG and different every run with 4 (e.g. 1.3e15 instead of 5.0e15): lost updates from load/add/store."
   ],
   "assigned": [
    "Homework 2"
   ],
   "due": [
    "Lab 05: Pthreads from Scratch"
   ]
  },
  {
   "n": 9,
   "date": "Mon 1/4",
   "iso": "2027-01-04",
   "topic": "Scheduling Basics and FCFS",
   "headline": "Scheduling basics and FCFS",
   "reading": {
    "page": {
     "title": "Reading 08 (Mon 1/4): Scheduling Basics and FCFS",
     "url": "https://canvas.latech.edu/courses/33873/pages/reading-08-mon-1-slash-4-scheduling-basics-and-fcfs",
     "published": false
    },
    "minutes": 30,
    "sections": [
     "L04: Types of Scheduling",
     "L04: Scheduling Criteria",
     "L04: Process Behavior and the CPU Scheduler",
     "L04: First-Come, First-Served"
    ],
    "focus": [
     "Name the four types of scheduling and the decision each one makes.",
     "Define turnaround time and response time. Which fits batch jobs, and which fits interactive users?",
     "What is the difference between a CPU-bound and an I/O-bound process?",
     "What is the convoy effect? Which algorithm suffers from it?"
    ],
    "inclass": "Draw FCFS Gantt charts by hand, then reorder the same jobs to see the convoy effect.",
    "review_only": false
   },
   "check": {
    "name": "Reading Check 08 (Mon 1/4)",
    "url": "https://canvas.latech.edu/courses/33873/assignments/340090",
    "published": false,
    "due": "2027-01-04T14:05",
    "questions": 3,
    "opens": "2027-01-04T14:00",
    "minutes": 5
   },
   "activity": {
    "name": "FCFS Gantt charts and the convoy effect",
    "handout": false,
    "summary": "Draw Gantt charts by hand, compute turnaround and waiting time, then reorder the jobs."
   },
   "points": [
    "Four types of scheduling: long-, medium-, short-term, I/O; where each sits on the state diagram.",
    "Criteria: turnaround (batch) vs response time (interactive); throughput, utilization, fairness. They conflict.",
    "CPU-bound vs I/O-bound; four decision points; preemptive vs nonpreemptive.",
    "Selection function w, e, s; dispatch latency.",
    "<b>FCFS:</b> order P1(24), P2(3), P3(3) &rArr; avg wait 17; reorder &rArr; 3. The convoy effect."
   ],
   "notes": [
    "First class after break.",
    "Reading checks for Day 10 onward are not created yet.",
    "Lab handout for today is not written yet."
   ],
   "assigned": []
  },
  {
   "n": 10,
   "date": "Wed 1/6",
   "iso": "2027-01-06",
   "topic": "SJF, SRTF, and Round Robin",
   "headline": "SJF, SRTF, Round Robin",
   "reading": {
    "page": {
     "title": "Reading 09 (Wed 1/6): SJF, SRTF, and Round Robin",
     "url": "https://canvas.latech.edu/courses/33873/pages/reading-09-wed-1-slash-6-sjf-srtf-and-round-robin",
     "published": false
    },
    "minutes": 15,
    "sections": [
     "L04: Shortest Job First and SRTF",
     "L04: Round Robin"
    ],
    "focus": [
     "Why is SJF optimal for average waiting time, and why is it difficult to implement?",
     "Write the exponential averaging formula and explain what &alpha; controls.",
     "How does SRTF differ from SJF?",
     "What happens to Round Robin when q is very large? When q is very small?"
    ],
    "inclass": "Run one workload under SJF, SRTF, and Round Robin, then change the quantum and compare.",
    "review_only": false
   },
   "activity": {
    "name": "Same workload under SJF, SRTF, RR",
    "handout": false,
    "summary": "Compare metrics; vary the RR quantum."
   },
   "points": [
    "Start with a 5-minute recap of FCFS and the metrics from Monday.",
    "SJF is optimal for average waiting time but needs the next burst length: exponential averaging &tau;<sub>n+1</sub> = &alpha;t<sub>n</sub> + (1&minus;&alpha;)&tau;<sub>n</sub>.",
    "SRTF = preemptive SJF.",
    "Round Robin: max wait (n&minus;1)q; large q &rarr; FCFS, tiny q &rarr; switching overhead."
   ],
   "assigned": []
  },
  {
   "n": 11,
   "date": "Fri 1/8",
   "iso": "2027-01-08",
   "topic": "Priority, Multilevel Queues, and Practice",
   "headline": "Priority, multilevel queues, practice",
   "reading": {
    "page": {
     "title": "Reading 10 (Fri 1/8): Priority, Multilevel Queues, and Practice",
     "url": "https://canvas.latech.edu/courses/33873/pages/reading-10-fri-1-slash-8-priority-multilevel-queues-and-practice",
     "published": false
    },
    "minutes": 25,
    "sections": [
     "L04: Priority Scheduling and Multilevel Queues",
     "L04: Practice Problems"
    ],
    "focus": [
     "What is starvation, which algorithms can cause it, and how does aging prevent it?",
     "What is the difference between a multilevel queue and a multilevel feedback queue?",
     "For each algorithm (FCFS, SJF, SRTF, RR, Priority), state whether it is preemptive and whether it can cause starvation."
    ],
    "inclass": "Scheduler showdown: each team runs one algorithm on a shared workload and we compare results. Homework 3 starts here.",
    "review_only": false
   },
   "activity": {
    "name": "Scheduler showdown (starts HW3)",
    "handout": false,
    "summary": "Teams run one algorithm each on a shared workload; compare."
   },
   "points": [
    "Priority scheduling; starvation and aging.",
    "Multilevel queue vs multilevel feedback queue.",
    "Table: for FCFS, SJF, SRTF, RR, Priority &mdash; preemptive? can it starve?"
   ],
   "notes": [
    "Homework 2 due.",
    "Homework 3 assigned."
   ],
   "assigned": [
    "Homework 3"
   ],
   "due": [
    "Homework 2"
   ]
  },
  {
   "n": 12,
   "date": "Mon 1/11",
   "iso": "2027-01-11",
   "topic": "Midterm Review",
   "headline": "Midterm review (Lessons 01&ndash;04)",
   "reading": {
    "page": {
     "title": "Reading 11 (Mon 1/11): Midterm Review",
     "url": "https://canvas.latech.edu/courses/33873/pages/reading-11-mon-1-slash-11-midterm-review",
     "published": false
    },
    "minutes": 60,
    "sections": [
     "L01: Lesson 01 Review Questions",
     "L02: Lesson 02 Review Questions",
     "L03: Lesson 03 Review Questions",
     "L04: Lesson 04 Review Questions"
    ],
    "focus": [
     "Work through the Review Questions for Lessons 01&ndash;04 without looking at the notes first.",
     "Mark every question you could not answer. Bring the two hardest ones to class."
    ],
    "inclass": "Midterm review driven by your questions. There is no reading check today.",
    "review_only": false
   },
   "points": [
    "Driven by the two hardest review questions each student brings.",
    "Hot spots: five/seven-state model, PCB vs process image, mode vs process switch, fork(), threads (ULT vs KLT), scheduling calculations."
   ],
   "timeline": [
    [
     "2:00",
     "No reading check"
    ],
    [
     "2:05",
     "Student questions from the Review Questions"
    ],
    [
     "2:45",
     "Scheduling practice problem"
    ],
    [
     "3:10",
     "Midterm logistics: no phones"
    ]
   ],
   "notes": [
    "No reading check today."
   ],
   "assigned": []
  },
  {
   "n": 13,
   "date": "Wed 1/13",
   "iso": "2027-01-13",
   "topic": "Midterm Exam",
   "headline": "MIDTERM EXAM",
   "points": [
    "Lessons 01&ndash;04. No cell phones (automatic zero)."
   ],
   "timeline": [
    [
     "2:00",
     "Midterm exam"
    ]
   ],
   "notes": [
    "Midterm worth 25%."
   ],
   "assigned": [],
   "due": [
    "Midterm"
   ]
  },
  {
   "n": 14,
   "date": "Fri 1/15",
   "iso": "2027-01-15",
   "topic": "Multiprocessor Systems and Processor Assignment",
   "headline": "Multiprocessor systems and processor assignment",
   "reading": {
    "page": {
     "title": "Reading 13 (Fri 1/15): Multiprocessor Systems and Processor Assignment",
     "url": "https://canvas.latech.edu/courses/33873/pages/reading-13-fri-1-slash-15-multiprocessor-systems-and-processor-assignment",
     "published": false
    },
    "minutes": 25,
    "sections": [
     "L05: Classifications of Multiprocessor Systems",
     "L05: Synchronization Granularity",
     "L05: Design Issues and Processor Assignment"
    ],
    "focus": [
     "Describe the three classifications of multiprocessor systems. Which one does SMP belong to?",
     "What is synchronization granularity? List the five grain sizes from finest to coarsest.",
     "Compare static and dynamic assignment of processes to processors. What problem does static assignment cause?",
     "How does the peer architecture differ from primary/secondary, and why does it complicate the OS?"
    ],
    "inclass": "Use <code>nproc</code>, <code>taskset</code>, and <code>htop</code> to pin work to specific cores and watch per-core load.",
    "review_only": false
   },
   "activity": {
    "name": "Core pinning with nproc / taskset / htop",
    "handout": false,
    "summary": "Pin work to cores and watch per-core load."
   },
   "points": [
    "Classifications: loosely coupled (distributed/cluster), functionally specialized, tightly coupled (SMP).",
    "Synchronization granularity, fine &rarr; independent; coarse-grained apps run with little change.",
    "Static vs dynamic assignment (load imbalance).",
    "Primary/secondary vs peer architecture."
   ],
   "notes": [
    "Homework 3 due."
   ],
   "assigned": [],
   "due": [
    "Homework 3"
   ]
  },
  {
   "n": 15,
   "date": "Wed 1/20",
   "iso": "2027-01-20",
   "topic": "Multiprocessor Process and Thread Scheduling",
   "headline": "Multiprocessor process and thread scheduling",
   "reading": {
    "page": {
     "title": "Reading 14 (Wed 1/20): Multiprocessor Process and Thread Scheduling",
     "url": "https://canvas.latech.edu/courses/33873/pages/reading-14-wed-1-slash-20-multiprocessor-process-and-thread-scheduling",
     "published": false
    },
    "minutes": 25,
    "sections": [
     "L05: Process Scheduling",
     "L05: Thread Scheduling and Load Sharing",
     "L05: Gang, Dedicated, and Dynamic Scheduling"
    ],
    "focus": [
     "Why does the choice of process scheduling algorithm matter less on a multiprocessor than on a uniprocessor?",
     "Name and briefly describe the four approaches to multiprocessor thread scheduling.",
     "Give two advantages and three disadvantages of load sharing.",
     "What is gang scheduling? Explain the difference between uniform and weighted gang scheduling."
    ],
    "inclass": "Paper simulation: schedule 8 threads on 4 cores using load sharing and then gang scheduling, and compare idle time.",
    "review_only": false
   },
   "activity": {
    "name": "Paper simulation: 8 threads on 4 cores",
    "handout": false,
    "summary": "Load sharing vs gang scheduling; compare idle time."
   },
   "points": [
    "Why the process-scheduling algorithm matters less with many CPUs.",
    "Four approaches: load sharing, gang scheduling, dedicated processor assignment, dynamic scheduling.",
    "Load sharing pros/cons and its three versions; uniform vs weighted gang scheduling."
   ],
   "notes": [
    "First class after MLK Day (no class Mon 1/18)."
   ],
   "assigned": []
  },
  {
   "n": 16,
   "date": "Fri 1/22",
   "iso": "2027-01-22",
   "topic": "Race Conditions and the Critical Section Problem",
   "headline": "Race conditions and the critical-section problem",
   "reading": {
    "page": {
     "title": "Reading 15 (Fri 1/22): Race Conditions and the Critical Section Problem",
     "url": "https://canvas.latech.edu/courses/33873/pages/reading-15-fri-1-slash-22-race-conditions-and-the-critical-section-problem",
     "published": false
    },
    "minutes": 25,
    "sections": [
     "L06: Background and Race Conditions",
     "L06: Key Terms",
     "L06: The Critical Section Problem"
    ],
    "focus": [
     "What is a race condition? Which process \"loses\" the race, and why does that matter?",
     "Why can <code>counter++</code> produce a wrong result when two threads run it at the same time? Show an interleaving that loses an update.",
     "Define: atomic operation, critical section, mutual exclusion, deadlock, livelock, and starvation.",
     "State the three requirements for a solution to the critical-section problem."
    ],
    "inclass": "Race condition lab: break a shared counter with two threads and find the critical section.",
    "review_only": false
   },
   "activity": {
    "name": "Race-condition lab",
    "handout": false,
    "summary": "Two threads, shared counter, wrong totals; find the critical section."
   },
   "points": [
    "Race condition; the \"loser\" (last writer) decides the value. <code>next_available_pid</code> example.",
    "<code>counter++</code> is load/add/store; show a lost-update interleaving.",
    "Atomic operation, critical section, mutual exclusion, deadlock, livelock, starvation.",
    "Entry / critical / exit / remainder sections; requirements: mutual exclusion, progress, bounded waiting."
   ],
   "assigned": []
  },
  {
   "n": 17,
   "date": "Mon 1/25",
   "iso": "2027-01-25",
   "topic": "Peterson's Algorithm and Hardware Support",
   "headline": "Peterson's algorithm and hardware support",
   "reading": {
    "page": {
     "title": "Reading 16 (Mon 1/25): Peterson's Algorithm and Hardware Support",
     "url": "https://canvas.latech.edu/courses/33873/pages/reading-16-mon-1-slash-25-petersons-algorithm-and-hardware-support",
     "published": false
    },
    "minutes": 25,
    "sections": [
     "L06: Software Solutions and Peterson's Algorithm",
     "L06: Memory Barriers",
     "L06: Hardware Instructions"
    ],
    "focus": [
     "For Attempt 2 (the flag array), show an interleaving that violates mutual exclusion.",
     "Write Peterson's algorithm and explain the roles of <code>flag</code> and <code>turn</code>.",
     "Why is Peterson's algorithm not guaranteed to work on modern architectures? What is a memory barrier?",
     "Describe what test-and-set does and how it can implement mutual exclusion."
    ],
    "inclass": "Trace Peterson's algorithm, then remove one line and find an interleaving that breaks it.",
    "review_only": false
   },
   "activity": {
    "name": "Break Peterson's algorithm",
    "handout": false,
    "summary": "Trace it, remove one line, find an interleaving that violates mutual exclusion."
   },
   "points": [
    "Attempt 1 (turn): strict alternation, fails progress. Attempt 2 (flags): both can enter.",
    "Peterson's: flag + turn; why <code>turn = j</code> comes before the loop.",
    "Instruction reordering and memory barriers; strongly vs weakly ordered memory.",
    "Test-and-set, compare-and-swap; busy waiting and spinlocks."
   ],
   "assigned": []
  },
  {
   "n": 18,
   "date": "Wed 1/27",
   "iso": "2027-01-27",
   "topic": "Mutexes, Semaphores, and Monitors",
   "headline": "Mutexes, semaphores, monitors",
   "reading": {
    "page": {
     "title": "Reading 17 (Wed 1/27): Mutexes, Semaphores, and Monitors",
     "url": "https://canvas.latech.edu/courses/33873/pages/reading-17-wed-1-slash-27-mutexes-semaphores-and-monitors",
     "published": false
    },
    "minutes": 25,
    "sections": [
     "L06: Mutex Locks",
     "L06: Semaphores",
     "L06: Monitors and Other Mechanisms"
    ],
    "focus": [
     "What are the two operations on a mutex lock? Why must they be atomic?",
     "What is the key difference between a mutex and a binary semaphore?",
     "If a semaphore's count is &minus;3, what does that tell you?",
     "Show how a semaphore initialized to 0 can force S1 in one thread to run before S2 in another."
    ],
    "inclass": "Fix the race condition from the Reading 15 lab with a mutex, then build a producer&ndash;consumer buffer with semaphores.",
    "review_only": false
   },
   "activity": {
    "name": "Mutex fix + producer/consumer",
    "handout": false,
    "summary": "Fix the Day 15 counter, then a bounded buffer with semaphores."
   },
   "points": [
    "Mutex acquire/release must be atomic.",
    "Mutex vs binary semaphore (ownership). semWait/semSignal; a count of &minus;3 = three waiting.",
    "Strong vs weak semaphores; a semaphore initialized to 0 forces ordering.",
    "Monitors and condition variables: signal with no waiter is lost (a semaphore remembers). Event flags (AND vs OR)."
   ],
   "assigned": []
  },
  {
   "n": 19,
   "date": "Fri 1/29",
   "iso": "2027-01-29",
   "topic": "Deadlock Conditions and Resource Allocation Graphs",
   "headline": "Deadlock conditions and resource allocation graphs",
   "reading": {
    "page": {
     "title": "Reading 18 (Fri 1/29): Deadlock Conditions and Resource Allocation Graphs",
     "url": "https://canvas.latech.edu/courses/33873/pages/reading-18-fri-1-slash-29-deadlock-conditions-and-resource-allocation-graphs",
     "published": false
    },
    "minutes": 30,
    "sections": [
     "L07: Deadlock and the Dining Philosophers",
     "L07: Conditions for Deadlock",
     "L07: Resource Allocation Graphs",
     "L07: Approaches to Handling Deadlock"
    ],
    "focus": [
     "Describe the dining philosophers problem and explain how it can deadlock.",
     "List and explain the four conditions for deadlock.",
     "If a resource allocation graph has no cycle, what can you conclude? What if it has a cycle?",
     "Compare the three general approaches to handling deadlock."
    ],
    "inclass": "Create a real deadlock with two threads and two mutexes, draw its resource allocation graph, and fix it.",
    "review_only": false
   },
   "activity": {
    "name": "Make and fix a real deadlock",
    "handout": false,
    "summary": "Two threads, two mutexes, opposite order; draw the RAG; fix with lock ordering."
   },
   "points": [
    "Dining philosophers; deadlock is permanent.",
    "Four conditions: mutual exclusion, hold and wait, no preemption, circular wait.",
    "Reusable vs consumable resources; request and assignment edges.",
    "No cycle &rArr; no deadlock; cycle with single instances &rArr; deadlock; multiple instances &rArr; maybe.",
    "Approaches: prevent, avoid, detect (or ignore)."
   ],
   "assigned": []
  },
  {
   "n": 20,
   "date": "Mon 2/1",
   "iso": "2027-02-01",
   "topic": "Prevention, the Banker's Algorithm, and Detection",
   "headline": "Prevention, the Banker's algorithm, detection",
   "reading": {
    "page": {
     "title": "Reading 19 (Mon 2/1): Prevention, the Banker's Algorithm, and Detection",
     "url": "https://canvas.latech.edu/courses/33873/pages/reading-19-mon-2-slash-1-prevention-the-bankers-algorithm-and-detection",
     "published": false
    },
    "minutes": 40,
    "sections": [
     "L07: Deadlock Prevention",
     "L07: Deadlock Avoidance and the Banker's Algorithm",
     "L07: Deadlock Detection and Recovery",
     "L07: Practice Problems"
    ],
    "focus": [
     "How does a linear ordering of resource types prevent circular wait?",
     "What is a safe state? Is every unsafe state deadlocked?",
     "Define the Available, Max, Allocation, and Need data structures in the banker's algorithm.",
     "List four ways to recover from deadlock."
    ],
    "inclass": "Banker's algorithm in pairs: find safe sequences and decide whether to grant or deny requests.",
    "review_only": false
   },
   "activity": {
    "name": "Banker's algorithm in pairs",
    "handout": false,
    "summary": "Find safe sequences; grant or deny requests."
   },
   "points": [
    "Preventing each condition; linear ordering of resources fixes circular wait.",
    "Safe state; unsafe is not necessarily deadlocked.",
    "Banker's: Available, Max, Allocation, Need = Max &minus; Allocation; safety and resource-request algorithms.",
    "Detection frequency trade-off; recovery options and choosing a victim."
   ],
   "assigned": []
  },
  {
   "n": 21,
   "date": "Wed 2/3",
   "iso": "2027-02-03",
   "topic": "Memory Management Requirements and Fragmentation",
   "headline": "Memory management requirements and fragmentation",
   "reading": {
    "page": {
     "title": "Reading 20 (Wed 2/3): Memory Management Requirements and Fragmentation",
     "url": "https://canvas.latech.edu/courses/33873/pages/reading-20-wed-2-slash-3-memory-management-requirements-and-fragmentation",
     "published": false
    },
    "minutes": 25,
    "sections": [
     "L08: Background",
     "L08: Requirements of Memory Management",
     "L08: Fragmentation"
    ],
    "focus": [
     "List the five requirements of memory management.",
     "How do base and limit registers provide protection? Why must the instructions that load them be privileged?",
     "Define internal and external fragmentation and give an example of each."
    ],
    "inclass": "Simulate first-fit, best-fit, and next-fit placement and measure the fragmentation each one leaves.",
    "review_only": false
   },
   "activity": {
    "name": "Placement simulation",
    "handout": false,
    "summary": "First-fit, best-fit, next-fit; measure fragmentation."
   },
   "points": [
    "Five requirements: relocation, protection, sharing, logical organization, physical organization.",
    "Base and limit registers; loading them must be privileged.",
    "Internal vs external fragmentation."
   ],
   "assigned": []
  },
  {
   "n": 22,
   "date": "Fri 2/5",
   "iso": "2027-02-05",
   "topic": "Partitioning and the Buddy System",
   "headline": "Partitioning and the buddy system",
   "reading": {
    "page": {
     "title": "Reading 21 (Fri 2/5): Partitioning and the Buddy System",
     "url": "https://canvas.latech.edu/courses/33873/pages/reading-21-fri-2-slash-5-partitioning-and-the-buddy-system",
     "published": false
    },
    "minutes": 15,
    "sections": [
     "L08: Partitioning",
     "L08: The Buddy System"
    ],
    "focus": [
     "Compare fixed and dynamic partitioning. Which kind of fragmentation does each suffer from?",
     "What is compaction, and what does it cost?",
     "Describe the first-fit, best-fit, and next-fit placement algorithms.",
     "How does the buddy system allocate a block? How does it free one?"
    ],
    "inclass": "Trace buddy-system allocations and frees by hand.",
    "review_only": false
   },
   "activity": {
    "name": "Buddy system traces",
    "handout": false,
    "summary": "Allocate and free by hand."
   },
   "points": [
    "Fixed vs dynamic partitioning (internal vs external fragmentation); compaction and its cost.",
    "First-fit, best-fit, next-fit.",
    "Buddy system: split to allocate, coalesce buddies on free."
   ],
   "notes": [
    "Homework 4 assigned.",
    "Last day to drop with a W.",
    "Mardi Gras break next (Feb 8&ndash;10)."
   ],
   "assigned": [
    "Homework 4"
   ]
  },
  {
   "n": 23,
   "date": "Fri 2/12",
   "iso": "2027-02-12",
   "topic": "Paging, Segmentation, and Virtual Memory",
   "headline": "Paging, segmentation, virtual memory",
   "reading": {
    "page": {
     "title": "Reading 22 (Fri 2/12): Paging, Segmentation, and Virtual Memory",
     "url": "https://canvas.latech.edu/courses/33873/pages/reading-22-fri-2-slash-12-paging-segmentation-and-virtual-memory",
     "published": false
    },
    "minutes": 40,
    "sections": [
     "L08: Paging",
     "L08: Segmentation",
     "L08: Virtual Memory",
     "L08: Practice Problems"
    ],
    "focus": [
     "Describe simple paging. What are pages, frames, and the page table?",
     "How is a logical address split into a page number and an offset? How is the physical address formed?",
     "Compare paging and segmentation.",
     "What is demand paging, and what is a page fault?"
    ],
    "inclass": "Translate logical addresses to physical addresses, then read a live process's memory map in <code>/proc</code>.",
    "review_only": false
   },
   "activity": {
    "name": "Address translation + /proc/&lt;pid&gt;/maps",
    "handout": false,
    "summary": "Translate addresses by hand, then read a live process memory map."
   },
   "points": [
    "Pages, frames, page table; logical address = page number + offset.",
    "2,048-byte pages, 10,000-byte process: 5 pages, 240 bytes internal fragmentation; worst case page &minus; 1, average page/2.",
    "Segmentation and segment tables; paging vs segmentation.",
    "Virtual memory benefits; the MMU; demand paging and page faults."
   ],
   "notes": [
    "First class after Mardi Gras."
   ],
   "assigned": []
  },
  {
   "n": 24,
   "date": "Mon 2/15",
   "iso": "2027-02-15",
   "topic": "Disks, Disk Performance, and SSDs",
   "headline": "Disks, disk performance, SSDs",
   "reading": {
    "page": {
     "title": "Reading 23 (Mon 2/15): Disks, Disk Performance, and SSDs",
     "url": "https://canvas.latech.edu/courses/33873/pages/reading-23-mon-2-slash-15-disks-disk-performance-and-ssds",
     "published": false
    },
    "minutes": 30,
    "sections": [
     "L09: Hard Disk Drives",
     "L09: Disk Performance",
     "L09: Nonvolatile Memory Devices",
     "L09: Disk Equations and Examples"
    ],
    "focus": [
     "Define track, sector, and cylinder.",
     "Write the formulas for rotation time and average rotational latency. What is the average rotational latency of a 10,000 RPM disk?",
     "What is the difference between access time and transfer time?",
     "Why do disk scheduling algorithms not help SSDs?"
    ],
    "inclass": "Compute disk access times from a real drive spec and compare an HDD with an SSD.",
    "review_only": false
   },
   "activity": {
    "name": "Disk access-time calculations",
    "handout": false,
    "summary": "Compute access times from a real drive spec; compare HDD and SSD."
   },
   "points": [
    "Track, sector, cylinder; head crash.",
    "Seek time = startup + traversal + settling; rotational latency: 10,000 RPM &rArr; 6 ms/rotation, 3 ms average.",
    "Access time vs transfer time; random vs sequential reads.",
    "SSD vs HDD; why disk scheduling does not help SSDs."
   ],
   "assigned": []
  },
  {
   "n": 25,
   "date": "Wed 2/17",
   "iso": "2027-02-17",
   "topic": "Disk Scheduling",
   "headline": "Disk scheduling",
   "reading": {
    "page": {
     "title": "Reading 24 (Wed 2/17): Disk Scheduling",
     "url": "https://canvas.latech.edu/courses/33873/pages/reading-24-wed-2-slash-17-disk-scheduling",
     "published": false
    },
    "minutes": 30,
    "sections": [
     "L09: Disk Scheduling",
     "L09: Disk Scheduling Algorithms",
     "L09: Practice Problems"
    ],
    "focus": [
     "Describe FCFS, SSTF, SCAN, LOOK, and C-SCAN disk scheduling.",
     "Which disk scheduling algorithm can cause starvation, and why?",
     "Why does C-SCAN give more uniform wait times than SCAN?",
     "How do N-step-SCAN and FSCAN keep the disk arm from getting stuck?"
    ],
    "inclass": "Trace FCFS, SSTF, SCAN, LOOK, and C-SCAN on one request queue and compare total head movement.",
    "review_only": false
   },
   "activity": {
    "name": "Head-movement traces",
    "handout": false,
    "summary": "FCFS, SSTF, SCAN, LOOK, C-SCAN on one queue; compare total movement."
   },
   "points": [
    "Contents of a disk I/O request.",
    "FCFS, SSTF (can starve), SCAN, LOOK, C-SCAN (more uniform waits).",
    "N-step-SCAN and FSCAN stop arm \"stickiness\"; the deadline scheduler favors reads."
   ],
   "notes": [
    "Homework 4 due Fri 2/19."
   ],
   "assigned": []
  },
  {
   "n": 26,
   "date": "Fri 2/19",
   "iso": "2027-02-19",
   "topic": "Operating System Security (1/2)",
   "headline": "Operating System Security (1/2)",
   "points": [
    "Notes for this lesson are not written yet."
   ],
   "notes": [
    "Homework 4 due.",
    "Reading for Days 26&ndash;27 still needs to be written."
   ],
   "assigned": [],
   "due": [
    "Homework 4"
   ]
  },
  {
   "n": 27,
   "date": "Mon 2/22",
   "iso": "2027-02-22",
   "topic": "Operating System Security (2/2)",
   "headline": "Operating System Security (2/2)",
   "points": [
    "Notes for this lesson are not written yet."
   ],
   "assigned": []
  },
  {
   "n": 28,
   "date": "Wed 2/24",
   "iso": "2027-02-24",
   "topic": "Catch-up / Project Work",
   "headline": "Catch-up / project work",
   "points": [
    "Buffer day for anything that slipped."
   ],
   "timeline": [
    [
     "2:00",
     "Catch-up or project work time"
    ]
   ],
   "assigned": []
  },
  {
   "n": 29,
   "date": "Fri 2/26",
   "iso": "2027-02-26",
   "topic": "Final Review",
   "headline": "Final review",
   "points": [
    "Student-driven review; emphasize Lessons 05&ndash;09 and Security."
   ],
   "timeline": [
    [
     "2:00",
     "Final review"
    ]
   ],
   "notes": [
    "Two OS Comparison Project due 11:59 PM."
   ],
   "assigned": [],
   "due": [
    "Two OS Comparison Project"
   ]
  },
  {
   "n": 30,
   "date": "Mon 3/1",
   "iso": "2027-03-01",
   "topic": "Final Exam",
   "headline": "FINAL EXAM",
   "points": [
    "Comprehensive. No cell phones."
   ],
   "timeline": [
    [
     "2:00",
     "Final exam"
    ]
   ],
   "notes": [
    "Final worth 35%."
   ],
   "assigned": [],
   "due": [
    "Final"
   ]
  }
 ],
 "deadlines": [
  {
   "name": "Lab 01: Linux Setup and Process States",
   "url": "https://canvas.latech.edu/courses/33873/assignments/340083",
   "published": true,
   "due": "2026-12-07T23:59",
   "day": 3
  },
  {
   "name": "Lab 02: /proc and Suspended Processes",
   "url": "https://canvas.latech.edu/courses/33873/assignments/340084",
   "published": true,
   "due": "2026-12-09T23:59",
   "day": 4
  },
  {
   "name": "Lab 03: fork(), Zombies, and Orphans",
   "url": "https://canvas.latech.edu/courses/33873/assignments/340085",
   "published": true,
   "due": "2026-12-11T23:59",
   "day": 5
  },
  {
   "name": "Lab 04: Thread Speedup",
   "url": "https://canvas.latech.edu/courses/33873/assignments/342111",
   "published": true,
   "due": "2026-12-14T23:59",
   "day": 6
  },
  {
   "name": "Lab 05: Pthreads from Scratch",
   "url": "https://canvas.latech.edu/courses/33873/assignments/342491",
   "published": false,
   "due": "2026-12-18T23:59",
   "day": 8
  },
  {
   "name": "Homework 1",
   "url": "https://canvas.latech.edu/courses/33873/assignments/336758",
   "published": true,
   "due": "2026-12-21T23:59",
   "day": null
  },
  {
   "name": "Homework 2",
   "url": "https://canvas.latech.edu/courses/33873/assignments/336759",
   "published": true,
   "due": "2027-01-08T23:59",
   "day": 11
  },
  {
   "name": "Midterm",
   "url": "https://canvas.latech.edu/courses/33873/assignments/336762",
   "published": true,
   "due": "2027-01-13T15:15",
   "day": 13
  },
  {
   "name": "Homework 3",
   "url": "https://canvas.latech.edu/courses/33873/assignments/336760",
   "published": true,
   "due": "2027-01-15T23:59",
   "day": 14
  },
  {
   "name": "Homework 4",
   "url": "https://canvas.latech.edu/courses/33873/assignments/336761",
   "published": false,
   "due": "2027-02-19T23:59",
   "day": 26
  },
  {
   "name": "Two OS Comparison Project",
   "url": "https://canvas.latech.edu/courses/33873/assignments/336769",
   "published": true,
   "due": "2027-02-26T23:59",
   "day": 29
  },
  {
   "name": "Final",
   "url": "https://canvas.latech.edu/courses/33873/assignments/336757",
   "published": true,
   "due": "2027-03-01T15:15",
   "day": 30
  }
 ]
};
