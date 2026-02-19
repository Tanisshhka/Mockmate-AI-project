import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import Button from '../components/Button';
import LoadingSkeleton from '../components/LoadingSkeleton';
import api from '../utils/api';
import toast from 'react-hot-toast';

const Bookmarks = () => {
    const [bookmarks, setBookmarks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBookmarks();
    }, []);

    const fetchBookmarks = async () => {
        try {
            const response = await api.get('/interview/bookmarks');
            setBookmarks(response.data.bookmarks);
        } catch (error) {
            toast.error('Failed to load bookmarks');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        try {
            await api.delete(`/interview/bookmark/${id}`);
            setBookmarks(bookmarks.filter(b => b._id !== id));
            toast.success('Bookmark removed');
        } catch (error) {
            toast.error('Failed to delete bookmark');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen p-6">
                <div className="max-w-7xl mx-auto">
                    <LoadingSkeleton type="card" count={3} />
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen p-6">
            <div className="max-w-7xl mx-auto space-y-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className="text-3xl md:text-4xl font-bold gradient-text mb-2">Bookmarked Questions</h1>
                    <p className="text-slate-600 dark:text-slate-400">Your saved questions for focused practice</p>
                </motion.div>

                {bookmarks.length === 0 ? (
                    <Card padding="p-12">
                        <div className="text-center">
                            <p className="text-6xl mb-4">📚</p>
                            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-2">No bookmarks yet</h2>
                            <p className="text-slate-600 dark:text-slate-400">Start practicing and bookmark important questions!</p>
                        </div>
                    </Card>
                ) : (
                    <div className="space-y-4">
                        {bookmarks.map((bookmark, index) => (
                            <motion.div
                                key={bookmark._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <Card hover={false} padding="p-6">
                                    <div className="flex justify-between items-start gap-4">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-2">
                                                {bookmark.role && (
                                                    <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-xs font-semibold">
                                                        {bookmark.role}
                                                    </span>
                                                )}
                                                {bookmark.category && (
                                                    <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-xs font-semibold">
                                                        {bookmark.category}
                                                    </span>
                                                )}
                                                {bookmark.difficulty && (
                                                    <span className="px-3 py-1 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 rounded-full text-xs font-semibold">
                                                        {bookmark.difficulty}
                                                    </span>
                                                )}
                                            </div>
                                            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-2">
                                                {bookmark.question}
                                            </h3>
                                            {bookmark.notes && (
                                                <p className="text-sm text-slate-600 dark:text-slate-400 italic">
                                                    Note: {bookmark.notes}
                                                </p>
                                            )}
                                            <p className="text-xs text-slate-500 dark:text-slate-500 mt-2">
                                                Saved on {new Date(bookmark.createdAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <Button
                                            variant="danger"
                                            size="sm"
                                            onClick={() => handleDelete(bookmark._id)}
                                        >
                                            Delete
                                        </Button>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Bookmarks;
