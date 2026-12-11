-- Dữ liệu mẫu. INSERT IGNORE + id cố định → chạy lại không bị nhân đôi
INSERT IGNORE INTO members (id, name, task) VALUES
  (1, 'Thành viên A', 'Header + Footer'),
  (2, 'Thành viên B', 'Trang Home'),
  (3, 'Thành viên C', 'Deploy Vercel');
