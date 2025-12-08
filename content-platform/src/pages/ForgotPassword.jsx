import { useState } from 'react';
import { Link } from 'react-router-dom';
import { KeyRound, ArrowLeft } from 'lucide-react';
import Input from '../components/Input';
import Button from '../components/Button';
import Card from '../components/Card';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock reset logic
        console.log('Resetting password for:', email);
        setSubmitted(true);
    };

    return (
        <div className="container mt-xl flex justify-center">
            <Card className="w-full max-w-md p-xl">
                <div className="text-center mb-lg">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-50 text-primary mb-md">
                        <KeyRound size={24} />
                    </div>
                    <h1 className="text-2xl font-bold">Reset Password</h1>
                    <p className="text-muted">
                        {submitted
                            ? 'Check your email for reset instructions'
                            : 'Enter your email to receive reset instructions'}
                    </p>
                </div>

                {!submitted ? (
                    <form onSubmit={handleSubmit}>
                        <Input
                            label="Email Address"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <Button type="submit" className="w-full mb-md" size="lg">
                            Send Reset Link
                        </Button>
                    </form>
                ) : (
                    <div className="text-center mb-md">
                        <p className="text-sm text-muted mb-lg">
                            We have sent a password reset link to <strong>{email}</strong>.
                            Please check your inbox and spam folder.
                        </p>
                        <Button variant="outline" className="w-full" onClick={() => setSubmitted(false)}>
                            Try another email
                        </Button>
                    </div>
                )}

                <div className="text-center">
                    <Link to="/login" className="text-sm text-muted hover:text-primary flex items-center justify-center gap-xs">
                        <ArrowLeft size={16} /> Back to Login
                    </Link>
                </div>
            </Card>
        </div>
    );
};

export default ForgotPassword;
