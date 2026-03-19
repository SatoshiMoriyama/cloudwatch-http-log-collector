import * as cdk from 'aws-cdk-lib/core';
import * as iam from 'aws-cdk-lib/aws-iam';
import * as logs from 'aws-cdk-lib/aws-logs';
import type { Construct } from 'constructs';

export class CdkStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // ロググループ
    const logGroup = new logs.LogGroup(this, 'LogGroup', {
      logGroupName: '/http-log-collector/test',
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      retention: logs.RetentionDays.ONE_DAY,
    });

    // ログストリーム
    new logs.LogStream(this, 'LogStream', {
      logGroup,
      logStreamName: 'test-stream',
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    // Bearerトークン認証用のIAMユーザー
    const user = new iam.User(this, 'HlcUser', {
      userName: 'cloudwatch-http-log-collector-user',
    });
    user.addManagedPolicy(
      iam.ManagedPolicy.fromAwsManagedPolicyName('CloudWatchLogsAPIKeyAccess'),
    );

    // 出力
    new cdk.CfnOutput(this, 'LogGroupName', { value: logGroup.logGroupName! });
    new cdk.CfnOutput(this, 'UserName', { value: user.userName! });
  }
}
