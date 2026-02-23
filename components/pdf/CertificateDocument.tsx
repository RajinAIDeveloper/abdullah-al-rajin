import React from 'react';
import { Page, Text, View, Document, StyleSheet, Font } from '@react-pdf/renderer';

// Register fonts
Font.register({
    family: 'Inter',
    src: 'https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.ttf'
});

const styles = StyleSheet.create({
    page: {
        flexDirection: 'column',
        backgroundColor: '#FFFFFF',
        padding: 40,
        fontFamily: 'Inter',
    },
    border: {
        border: '2px solid #1a365d',
        height: '100%',
        padding: 20,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
    },
    header: {
        marginBottom: 20,
        textAlign: 'center',
    },
    title: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#1a365d',
        marginBottom: 10,
        textTransform: 'uppercase',
    },
    subtitle: {
        fontSize: 14,
        color: '#4a5568',
        marginBottom: 30,
    },
    recipient: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#2d3748',
        marginBottom: 10,
        borderBottom: '1px solid #cbd5e0',
        paddingBottom: 5,
        minWidth: 300,
        textAlign: 'center',
    },
    text: {
        fontSize: 12,
        color: '#4a5568',
        marginBottom: 5,
        textAlign: 'center',
        maxWidth: 400,
        lineHeight: 1.5,
    },
    courseName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2b6cb0',
        marginVertical: 10,
    },
    footer: {
        marginTop: 50,
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        paddingHorizontal: 40,
    },
    signatureLine: {
        borderTop: '1px solid #4a5568',
        width: 150,
        marginTop: 40,
        textAlign: 'center',
        fontSize: 10,
        paddingTop: 5,
    },
    date: {
        fontSize: 10,
        color: '#718096',
        marginTop: 20,
    },
    logo: {
        width: 60,
        height: 60,
        marginBottom: 20
    }
});

interface CertificateProps {
    studentName: string;
    courseName: string;
    issueDate: string;
    instructorName: string;
    certificateId: string;
}

const CertificateDocument: React.FC<CertificateProps> = ({
    studentName,
    courseName,
    issueDate,
    instructorName,
    certificateId
}) => (
    <Document>
        <Page size="A4" orientation="landscape" style={styles.page}>
            <View style={styles.border}>

                {/* Badge/Logo Placeholder */}
                <View style={{ width: 60, height: 60, borderRadius: 30, backgroundColor: '#ebf8ff', marginBottom: 20, alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ fontSize: 30, color: '#2b6cb0' }}>A</Text>
                </View>

                <View style={styles.header}>
                    <Text style={styles.title}>Certificate of Completion</Text>
                    <Text style={styles.subtitle}>This is to certify that</Text>

                    <Text style={styles.recipient}>{studentName}</Text>

                    <Text style={styles.text}>has successfully completed the comprehensive training on</Text>

                    <Text style={styles.courseName}>{courseName}</Text>

                    <Text style={styles.text}>
                        Demonstrating high proficiency and understanding of the core concepts,
                        implementation strategies, and practical applications.
                    </Text>
                </View>

                <View style={styles.footer}>
                    <View>
                        <Text style={styles.signatureLine}>{instructorName}</Text>
                        <Text style={{ fontSize: 10, textAlign: 'center', color: '#718096' }}>Instructor</Text>
                    </View>
                    <View style={{ alignItems: 'flex-end' }}>
                        <Text style={styles.date}>Issue Date: {issueDate}</Text>
                        <Text style={{ fontSize: 9, color: '#a0aec0', marginTop: 5 }}>ID: {certificateId}</Text>
                    </View>
                </View>
            </View>
        </Page>
    </Document>
);

export default CertificateDocument;
