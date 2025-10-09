import { Request, Response, NextFunction } from 'express';
import { getDb } from '../config';

// THIS IS A STUB FILE. The applicant needs to implement the logic.

export const createKeyword = async (req: Request, res: Response, next: NextFunction) => {   
    try {
        const db = getDb();

        const { name, isActive } = req.body;

        // Validate Input
        if (!name || typeof name !== 'string'){
            return res.status(400).json({ message: 'Invalid Request: "name" is required and must be a string' });
        }

        // Add to Firestore
        const newKeyword = {
            name: name.trim(),
            createdAt: new Date().toISOString(),
            isActive: isActive  
        };
        
        const docRef = await db.collection('keywords').add(newKeyword);

        // Return created keyword
        res.status(201).json({
            message: `Keyword ${newKeyword.name} created succesfully`,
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
        console.error(error); // log for debugging
        res.status(500).json({
            message: 'Failed to fetch keywords'
        });
        next(error);
    }
};

export const getKeywordById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const db = getDb();

        const id = req.params.id;

        // Validate id
        if(!id){
            return res.status(400).json({ message: 'Invalid Request: Id must not be empty'});
        }
        
        const docRef = db.collection('keywords').doc(id);
        const docSnap = await docRef.get();

        // Check if document/keyword exist
        if(!docSnap.exists){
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

        const id = req.params.id;
        const { newname } = req.body;

         // Validate id and name
        if(!id || !newname){
            return res.status(400).json({ message: 'Invalid Request: Id and new name must not be empty'});
        }

        const docRef = db.collection('keywords').doc(id);

        // Check if document/keyword exists
        const docSnap = await docRef.get();
        if(!docSnap.exists){
            return res.status(404).json({ message: 'Keyword not found'});
        }

         // Update the name and updatedAt fields
        await docRef.update({
            name: newname.trim(),
            updatedAt: new Date().toISOString(),    
        });

        res.status(201).json({ 
            message: 'Keyword Updated', 
            updateKeyword: { id, name: newname.trim() } });

    } catch (error) {
        next(error);
    }
};

export const updateKeywordStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const db= getDb();

        const id = req.params.id;
        const { isActive } = req.body;

        // Validate id
        if(!id || typeof isActive !== 'boolean'){
            return res.status(400).json({ message: 'Invalid Request: Id must be present and isActive must be a boolean' });
        }

        const docRef = db.collection('keywords').doc(id);

        // Check if document/keyword exists
        const docSnap = await docRef.get();
        if(!docSnap.exists){
            return res.status(404).json({ message: 'Keyword not found' })
        }

        // Update status of the keyword
        await docRef.update({
            isActive: isActive
        });

        res.status(201).json({ 
            message: `Status of the ${docSnap.data()?.name} updated`, 
            isActive});

    } catch (error) {
        next(error);
    }
};

export const deleteKeyword = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const db = getDb();
        
        const id = req.params.id;

        // Validate id
        if(!id){
            return res.status(400).json({ message: 'Invalid Request: Id must be present' });
        }

        // Check if document/keyword exists
        const docRef = db.collection('keywords').doc(id);
        const docSnap = await docRef.get();
        if(!docSnap.exists){
            return res.status(404).json({ message: 'Keyword not found'});
        }
        
        // Deleting keyword
        await docRef.delete();
        
        res.status(200).json({
            message: `Keyword ${docSnap.data()?.name} deleted succesfully`,
            deletedKeyword: { id }
        })

    } catch (error) {
        next(error);
    }
};
