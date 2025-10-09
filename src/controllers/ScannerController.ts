import { Request, Response, NextFunction } from 'express';
import pdf from 'pdf-parse';
import { getDb } from '../config';

// THIS IS A STUB FILE. The applicant needs to implement the logic.

export const scanCv = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const db = getDb();

        if (!req.file) {
            return res.status(400).json({ message: 'No CV file uploaded.' });
        }

        // Extract text from the PDF buffer (req.file.buffer).
        const data = await pdf(req.file.buffer);
        const cvText = data.text;
        
        // Find email and name from the text.
        const emailMatch = cvText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}/);
        const email = emailMatch ? emailMatch[0] : null
        if(!email){
            return res.status(400).json({ message: 'No Valid email found in CV.'});
        }

        const lines = cvText.split('\n').map(line => line.trim()).filter(line => line.length > 0);
        let extractedName = "Unknown";
        if(lines.length > 0 ){
            const firstLineWords = lines[0].split(' ');
            extractedName = firstLineWords.slice(0, 2).join(' ');
        }

        // Fetch active keywords from Firestore.
        const snapShot = await db.collection('keywords').where('isActive', '==', true).get();
        const activeKeywords = snapShot.docs.map(doc => doc.data().name);

        // Match keywords against the cvText.
        const matchedKeywords = activeKeywords.filter(keyword => 
            cvText.toLowerCase().includes(keyword.toLowerCase())
        );

        // Save the results to Firestore, using the email as the document ID.
        await db.collection('scanned_cvs').doc(email).set({
            email,
            extractedName,
            matchedKeywords,
            fulltext: cvText,
            scannedAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        });
        
        // Return the result.
        res.status(201).json({
            email,
            extractedName,
            matchedKeywords,
            totalKeywordsMatched: matchedKeywords.length
        });

    } catch (error) {
        next(error);
    }
};

export const rescanCv = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const db = getDb();
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({ message: 'Email is required for rescan.' });
        }

        // Find the CV document in Firestore by email.
        const cvRef = db.collection('scanned_cvs').doc(email);
        const cvSnap = await cvRef.get();

        if (!cvSnap.exists) {
            return res.status(404).json({ message: 'CV not found for the provided email.' });
        }

        const cvData = cvSnap.data()
        const fullText = cvData?.fullText || '';

        // Fetch active keywords from Firestore.
        const keywordsSnapshot = await db.collection('keywords')
            .where('isActive', '==', true)
            .get();

        const activeKeywords = keywordsSnapshot.docs.map(doc => doc.data().name);

        // Re-run matching logic on the stored `fullText`.
        const matchedKeywords = activeKeywords.filter(keyword =>
            fullText.toLowerCase().includes(keyword.toLowerCase())
        );

        // Update the document in Firestore.
        await cvRef.update({
            matchedKeywords,
            updatedAt: new Date().toISOString()
        })

        // Return the updated document.
        res.status(200).json({
            email,
            extractedName: cvData?.extractedName,
            matchedKeywords,
            totalKeywordsMatched: matchedKeywords.length,
            scannedAt: cvData?.scannedAt,
            updatedAt: new Date().toISOString()
        });
        
        res.status(501).json({ message: 'Not Implemented' });
    } catch (error) {
        next(error);
    }
};
