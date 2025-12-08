import { useState } from 'react';
import Button from './Button';
import Input from './Input';
import '../styles/CommentSection.css';

const CommentSection = () => {
    const [comments, setComments] = useState([
        { id: 1, author: 'Jane Doe', date: 'Oct 25, 2023', content: 'Great article! Really helped me understand the concepts.' },
        { id: 2, author: 'John Smith', date: 'Oct 26, 2023', content: 'I have a question about the second point. Can you elaborate?' },
    ]);
    const [newComment, setNewComment] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        const comment = {
            id: comments.length + 1,
            author: 'Current User',
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            content: newComment,
        };

        setComments([...comments, comment]);
        setNewComment('');
    };

    return (
        <div className="comment-section mt-xl">
            <h3 className="text-xl font-bold mb-md">Comments ({comments.length})</h3>

            <div className="comment-list mb-lg">
                {comments.map((comment) => (
                    <div key={comment.id} className="comment-item">
                        <div className="comment-header">
                            <span className="comment-author">{comment.author}</span>
                            <span className="comment-date">{comment.date}</span>
                        </div>
                        <p className="comment-content">{comment.content}</p>
                    </div>
                ))}
            </div>

            <form onSubmit={handleSubmit} className="comment-form">
                <h4 className="text-lg font-semibold mb-sm">Leave a comment</h4>
                <textarea
                    className="input-field mb-sm"
                    rows="4"
                    placeholder="Write your comment here..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                ></textarea>
                <Button type="submit">Post Comment</Button>
            </form>
        </div>
    );
};

export default CommentSection;
