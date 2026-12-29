output "vpc_id" {
  description = "ID of the main VPC"
  value       = aws_vpc.main.id
}

output "public_subnet_ids" {
  description = "IDs of the public subnets"
  value       = aws_subnet.public[*].id
}

output "private_subnet_ids" {
  description = "IDs of the private subnets"
  value       = aws_subnet.private[*].id
}

output "availability_zones" {
  description = "Availability zones used"
  value       = data.aws_availability_zones.available.names
}
output "alb_security_group_id" {
  value = aws_security_group.alb.id
}

output "app_security_group_id" {
  value = aws_security_group.app.id
}

output "database_security_group_id" {
  value = aws_security_group.database.id
}
output "load_balancer_dns" {
  description = "Public DNS address of the application load balancer"
  value       = aws_lb.main.dns_name
}

output "database_endpoint" {
  description = "PostgreSQL database endpoint"
  value       = aws_db_instance.main.endpoint
  sensitive   = true
}

output "s3_bucket_name" {
  description = "Application storage bucket"
  value       = aws_s3_bucket.main.bucket
}

output "autoscaling_group_name" {
  description = "Application Auto Scaling Group"
  value       = aws_autoscaling_group.app.name
}