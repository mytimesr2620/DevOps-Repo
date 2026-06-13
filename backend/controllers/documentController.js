const Document = require('../models/Document');

const listDocuments = async (req, res) => {
  const search = req.query.search || '';
  const filter = search ? {
    $or: [
      { title: new RegExp(search, 'i') },
      { category: new RegExp(search, 'i') }
    ]
  } : {};
  res.json(await Document.find(filter).sort({ uploadedDate: -1 }));
};

const createDocument = async (req, res) => {
  const document = await Document.create(req.body);
  res.status(201).json(document);
};

const updateDocument = async (req, res) => {
  const document = await Document.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!document) {
    res.status(404);
    throw new Error('Document not found');
  }
  res.json(document);
};

const deleteDocument = async (req, res) => {
  const document = await Document.findByIdAndDelete(req.params.id);
  if (!document) {
    res.status(404);
    throw new Error('Document not found');
  }
  res.json({ message: 'Document deleted' });
};

module.exports = { listDocuments, createDocument, updateDocument, deleteDocument };
