import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const topics = [
    { id: 'arrays', title: 'Arrays & Hashing', desc: 'The foundation of data structures. Learn to manipulate arrays and use hash maps for O(1) lookups.', icon: '[]', levels: { easy: 4, medium: 3, hard: 3 } },
    { id: 'two-pointers', title: 'Two Pointers', desc: 'Iterate with two pointers to solve problems in linear time, avoiding nested loops.', icon: '👉👈', levels: { easy: 4, medium: 3, hard: 3 } },
    { id: 'sliding-window', title: 'Sliding Window', desc: 'Maintain a window that satisfies a condition to solve subarray problems optimally.', icon: '🪟', levels: { easy: 4, medium: 3, hard: 3 } },
    { id: 'stack', title: 'Stack', desc: 'LIFO data structure. Essential for parsing, history, and monotonic logic problems.', icon: '🥞', levels: { easy: 4, medium: 3, hard: 3 } },
    { id: 'binary-search', title: 'Binary Search', desc: 'Find elements in O(log n) time. Not just for sorted arrays, but searching answer spaces.', icon: '🔍', levels: { easy: 4, medium: 3, hard: 3 } },
    { id: 'linked-list', title: 'Linked List', desc: 'A linear collection of data elements where order is not given by their physical placement.', icon: '🔗', levels: { easy: 4, medium: 3, hard: 3 } },
    { id: 'trees', title: 'Trees', desc: 'Hierarchical structures. Master DFS, BFS, and recursive tree traversal patterns.', icon: '🌳', levels: { easy: 4, medium: 3, hard: 3 } },
    { id: 'tries', title: 'Tries', desc: 'A type of search tree, an ordered tree data structure used to store a dynamic set or associative array.', icon: '🌲', levels: { easy: 4, medium: 3, hard: 3 } },
    { id: 'heap', title: 'Heap / Priority Queue', desc: 'A specialized tree-based data structure which is essentially an almost complete tree that satisfies the heap property.', icon: '⛰️', levels: { easy: 4, medium: 3, hard: 3 } },
    { id: 'backtracking', title: 'Backtracking', desc: 'A general algorithm for finding all (or some) solutions to some computational problems, notably constraint satisfaction problems.', icon: '🔄', levels: { easy: 4, medium: 3, hard: 3 } },
    { id: 'graphs', title: 'Graphs', desc: 'A non-linear data structure consisting of nodes and edges. Learn traversal, shortest path, and topological sort.', icon: '🕸️', levels: { easy: 4, medium: 3, hard: 3 } },
    { id: 'dynamic-programming', title: '1-D Dynamic Programming', desc: 'An algorithmic technique for solving an optimization problem by breaking it down into simpler subproblems.', icon: '🧠', levels: { easy: 4, medium: 3, hard: 3 } },
];

const Topics = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-[calc(100vh-64px)] bg-[#131A26] p-8 font-sans text-gray-200">
            <div className="max-w-6xl mx-auto">
                <div className="mb-10 text-center">
                    <h1 className="text-4xl font-extrabold text-white mb-3">DSA Topic Roadmap</h1>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Master the core patterns of computer science. Each topic will test your ability to <span className="text-[#88cc14]">reason first, code second</span>.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {topics.map((topic, index) => {
                        return (
                            <motion.div
                                key={topic.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                onClick={() => navigate(`/topics/${topic.id}`)}
                                className="bg-[#182236] border border-[#2D3A54] hover:border-[#88cc14] rounded-xl overflow-hidden cursor-pointer group hover:shadow-[0_0_20px_rgba(136,204,20,0.1)] transition-all flex flex-col h-full relative"
                            >
                                {/* Card Header Pattern */}
                                <div className="h-32 relative overflow-hidden flex items-center justify-center bg-black/50">
                                    {/* Abstract BG */}
                                    <div
                                        className="absolute inset-0 opacity-40 mix-blend-screen scale-110 group-hover:scale-125 transition-transform duration-700"
                                        style={{
                                            backgroundImage: "url('/dsa-cover.png')",
                                            backgroundSize: 'cover',
                                            backgroundPosition: 'center'
                                        }}
                                    ></div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#182236] to-transparent"></div>
                                    <span className="text-6xl group-hover:scale-110 transition-transform relative z-10 drop-shadow-2xl">{topic.icon}</span>
                                </div>

                                {/* Card Content */}
                                <div className="p-6 flex flex-col flex-1">
                                    <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-[#88cc14] transition-colors">{topic.title}</h2>
                                    <p className="text-gray-400 text-sm mb-4 flex-1">{topic.desc}</p>

                                    {/* level indicators */}
                                    <div className="flex gap-2 mt-auto">
                                        <div className="text-xs font-semibold px-2 py-1 rounded bg-[#131A26] text-emerald-400 border border-emerald-900">
                                            Easy: {topic.levels.easy}
                                        </div>
                                        <div className="text-xs font-semibold px-2 py-1 rounded bg-[#131A26] text-yellow-400 border border-yellow-900">
                                            Med: {topic.levels.medium}
                                        </div>
                                        <div className="text-xs font-semibold px-2 py-1 rounded bg-[#131A26] text-red-400 border border-red-900">
                                            Hard: {topic.levels.hard}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Topics;
