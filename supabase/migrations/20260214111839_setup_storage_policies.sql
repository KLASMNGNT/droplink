/*
  # Storage Policies for Drop Files

  ## Security Rules
  
  ### drop-files bucket (private)
  - Creators can upload files to their own drops
  - No public read access (downloads via signed URLs only)
  - Creators can delete their own drop files
  
  ### drop-previews bucket (public)
  - Creators can upload previews for their drops
  - Public read access for previews (used in drop page before payment)
  - Creators can delete their own previews
*/

-- Policies for drop-files bucket (private files, accessed via signed URLs only)
CREATE POLICY "Creators can upload files to own drops"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'drop-files' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Creators can delete own drop files"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'drop-files' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

-- Policies for drop-previews bucket (public read for previews)
CREATE POLICY "Anyone can view previews"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'drop-previews');

CREATE POLICY "Creators can upload previews to own drops"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'drop-previews' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Creators can delete own previews"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'drop-previews' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );