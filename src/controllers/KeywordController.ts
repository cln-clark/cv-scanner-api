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
        const db = getDb();

         const { 
            isActive, 
            sortBy = 'createdAt', 
            sortOrder = 'asc', 
            page = '1', 
            limit = '10' } = req.query;

        let query: FirebaseFirestore.Query<FirebaseFirestore.DocumentData> = db.collection('keywords');

        // Filter by isActive
        if(isActive !== undefined){
            query = query.where('isActive', '==', isActive === 'true');
        }

        // Sorting
        query = query.orderBy(sortBy as string, (sortOrder as String).toLowerCase() === 'asc' ? 'asc' : 'desc');

        // Pagination
        const pageNumber = parseInt(page as string, 10);
        const pageSize = parseInt(limit as string, 10);
        const offset = (pageNumber - 1) * pageSize;
        query = query.offset(offset).limit(pageSize);

        // Execute query
        const snapshot = await query.get();
        const keywords: any[] = [];
        snapshot.forEach(doc =>{
            keywords.push({
                id:doc.id, ...doc.data()});
        });

        res.status(201).json({
            message: 'Keywords retrieved succesfully',
            page: pageNumber,
            limit: pageSize,
            data: keywords,
        });

    } catch (error) {
        next(error);
    }
};

export const getKeywordById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const db = getDb();

        const id = req.params.id;

        // Validate Input
        if(!id){
            return res.status(400).json({ message: 'Invalid Request: Id must not be empty'});
        }
        
        const docRef = db.collection('keywords').doc(id);
        const docSnap = await docRef.get();

        // Check if document/keyword exist
        if(!docSnap){
            return res.status(404).json({ message: 'Keyword not found'});
        }

        const keyword = { id: docSnap.id, ...docSnap.data()};

        res.status(201).json({
            message: 'Keyword retrieved succesfully',
            keyword });

    } catch (error) {
        next(error);
    }
};

export const updateKeyword = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const db = getDb();

        const { id, newname } = req.body;

        if(!id || !newname){
            return res.status(400).json({ message: 'Invalid Request: Id and new name must not be empty'});
        }

        const docRef = db.collection('keywords').doc(id);

        // Check if document/keyword exists
        const docSnap = docRef.get();
        if(!docSnap){
            return res.status(400).json({ message: 'Keyword not found'});
        }

         // Update the name and updatedAt fields
        await docRef.update({
            name: newname.trim(),
            updatedAt: new Date().toISOString(),    
        });

        res.status(201).json({ message: 'Keyword Updated', updateKeyword: { id, name: newname.trim() } });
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
