import Note from "../models/Note.js";

export async function getAllNotes(req, res) {
    try{
        const notes = await Note.find().sort({createdAt:-1});
        res.status(200).json(notes);
    }catch (error) {
        console.error("Error in getAllNotes Controller",error);
        res.status(500).json({message:"Internal Server error"});
    }
}

export async function getNoteById(req, res) {
    try{
        const note = await Note.findById(req.params.id);
        if(!note) return res.status(404).json({message:"Note Has Not Found"});
        res.status(200).json(note);
    }catch (error) {
        console.error("Error in getNotesById Controller",error);
        res.status(500).json({message:"Internal Server error"});
    }
}

export async function createNote(req, res) {
    try{
        const { title, content } = req.body;
        const note = new Note({ title, content});
        const savedNote = await note.save();
        res.status(201).json(savedNote);
    }catch (error) {
        console.error("Error in CreateNote Controller",error);
        res.status(500).json({message:"Internal Server error"});
    }
}

export async function updateNote(req, res) {
    try{
        const { title, content } = req.body;
        const updatedNote = await Note.findByIdAndUpdate(req.params.id, {title,content},{new:true});
        if(!updatedNote){
        return res.status(404).json({message :"Note not Found"});
        }
        res.status(200).json({message : "Notes updated successfully"});
    }
    catch (error) {
        console.error("Error in UpdateNote Controller",error);
        res.status(500).json({message:"Internal Server error"});
    }
}

export async function deleteNote(req, res) {
    try{
        const { title, content } = req.body;
        const deletedNote = await Note.findByIdAndDelete(req.params.id, {title,content},{new:true});
        if(!deletedNote){
        return res.status(404).json({message :"Note not Found"});
        }
        res.status(200).json({message : "Notes Deleted successfully"});
    }
    catch (error) {
        console.error("Error in DeleteNote Controller",error);
        res.status(500).json({message:"Internal Server error"});
    }
}