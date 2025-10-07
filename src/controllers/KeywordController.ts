import { Request, Response, NextFunction } from 'express';
import { getDb } from '../config';

// THIS IS A STUB FILE. The applicant needs to implement the logic.

export const createKeyword = async (req: Request, res: Response, next: NextFunction) => {   
    try {
        const db = getDb();

        const { name } = req.body;

        // Validate Input
        if (!name || typeof name !== 'string'){
            return res.status(400).json({ message: 'Invalid Request: "name" is required and must be a string' });
        }

        // Add to Firestore
        const newKeyword = {
            name: name.trim(),
            createdAt: new Date().toISOString(),    
        };
        
        const docRef = await db.collection('keywords').add(newKeyword);

        // Return created keyword
        res.status(201).json({
            message: 'Keyword ${newKeyword.name} created succesfully',
            id: docRef.id,
            data: newKeyword
        })
        
    } catch (error) {
        next(error);
    }
};

export const getKeywords = async (req: Request, res: Response, next: NextFunction) => {
    try {

    } catch (error) {
        next(error);
    }
};

export const getKeywordById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        // TODO: Implement logic to get a single keyword.
        res.status(501).json({ message: 'Not Implemented' });
    } catch (error) {
        next(error);
    }
};

export const updateKeyword = async (req: Request, res: Response, next: NextFunction) => {
    try {
        // TODO: Implement logic to update a keyword's name.
        res.status(501).json({ message: 'Not Implemented' });
    } catch (error) {
        next(error);
    }
};

export const updateKeywordStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
        // TODO: Implement logic to update a keyword's isActive status.
        res.status(501).json({ message: 'Not Implemented' });
    } catch (error) {
        next(error);
    }
};

export const deleteKeyword = async (req: Request, res: Response, next: NextFunction) => {
    try {
        // TODO: Implement logic to delete a keyword.
        res.status(501).json({ message: 'Not Implemented' });
    } catch (error) {
        next(error);
    }
};
