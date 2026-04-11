'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { PDFDownloadLink } from '@react-pdf/renderer';
import CertificateDocument from '@/components/pdf/CertificateDocument';
import { Download, CheckCircle, Search } from 'lucide-react';
import { apiGet } from '@/lib/api';
import { PERSONAL_INFO } from '@/lib/portfolio-content';

const PDFViewer = dynamic(
    () => import('@react-pdf/renderer').then((mod) => mod.PDFViewer),
    {
        ssr: false,
        loading: () => <p>Loading PDF Viewer...</p>,
    },
);

export default function VerifyCertificate() {
    const [certId, setCertId] = useState('');
    const [isVerified, setIsVerified] = useState(false);
    const [loading, setLoading] = useState(false);
    const [certData, setCertData] = useState<{
        studentName: string;
        courseName: string;
        issueDate: string;
        instructorName: string;
        certificateId: string;
    } | null>(null);

    type VerifyResponse = {
        certificate_id: string;
        student_name: string;
        course_name: string;
        issue_date: string;
        instructor_name: string;
        revoked_at?: string | null;
    };

    const handleVerify = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        (async () => {
            try {
                const data = await apiGet<VerifyResponse | null>(`/certificates/verify/${encodeURIComponent(certId)}`);
                if (!data) {
                    setIsVerified(false);
                    setCertData(null);
                    alert("Invalid or revoked Certificate ID");
                } else {
                    setCertData({
                        studentName: data.student_name,
                        courseName: data.course_name,
                        issueDate: data.issue_date,
                        instructorName: data.instructor_name,
                        certificateId: data.certificate_id,
                    });
                    setIsVerified(true);
                }
            } catch {
                setIsVerified(false);
                setCertData(null);
                alert("Verification failed. Is the backend running?");
            } finally {
                setLoading(false);
            }
        })();
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-24 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
            <div className="max-w-3xl w-full space-y-8 text-center">
                <div>
                    <h2 className="mt-6 text-3xl font-extrabold text-gray-900 dark:text-white">
                        Verify Certificate Authenticity
                    </h2>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                        Enter the unique Certificate ID to verify credentials issued through {PERSONAL_INFO.name}&apos;s portfolio verification flow.
                    </p>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleVerify}>
                    <div className="rounded-md shadow-sm -space-y-px">
                        <div>
                            <label htmlFor="cert-id" className="sr-only">Certificate ID</label>
                            <input
                                id="cert-id"
                                name="certId"
                                type="text"
                                required
                                className="appearance-none rounded-none relative block w-full px-3 py-4 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md rounded-b-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                                placeholder="Enter Certificate ID (e.g., A-2026-X89Z)"
                                value={certId}
                                onChange={(e) => setCertId(e.target.value)}
                            />
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-all"
                        >
                            {loading ? (
                                <span className="flex items-center">
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Verifying...
                                </span>
                            ) : (
                                <span className="flex items-center">
                                    <Search className="mr-2 h-4 w-4" />
                                    Verify Now
                                </span>
                            )}
                        </button>
                    </div>
                </form>

                {isVerified && certData && (
                    <div className="mt-10 bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg border border-green-100 dark:border-green-900 animate-fade-in-up">
                        <div className="flex items-center justify-center mb-6">
                            <div className="bg-green-100 dark:bg-green-900 rounded-full p-2">
                                <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
                            </div>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Verified Credential</h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-6">
                            This certificate was issued to <span className="font-semibold text-gray-900 dark:text-white">{certData.studentName}</span> on {certData.issueDate}.
                        </p>

                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <PDFDownloadLink
                                document={<CertificateDocument {...certData} />}
                                fileName={`certificate-${certData.certificateId}.pdf`}
                                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700 transition-colors"
                            >
                                <Download className="mr-2 h-5 w-5" />
                                Download Verified PDF
                            </PDFDownloadLink>
                        </div>

                        <div className="mt-8 h-[400px] border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden hidden md:block">
                            <PDFViewer width="100%" height="100%" className="border-none">
                                <CertificateDocument {...certData} />
                            </PDFViewer>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
