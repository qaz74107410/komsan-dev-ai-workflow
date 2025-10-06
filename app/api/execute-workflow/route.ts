import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { workflowId, webhookId, userId, executionId, inputs } = body

    const supabase = createClient()

    // Verify user has credits
    const { data: user } = await supabase
      .from('users')
      .select('credits_used, credits_total')
      .eq('id', userId)
      .single()

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    const creditsRemaining = user.credits_total - user.credits_used

    if (creditsRemaining <= 0) {
      return NextResponse.json(
        { error: 'Insufficient credits' },
        { status: 403 }
      )
    }

    // Get workflow details
    const { data: workflow } = await supabase
      .from('workflows')
      .select('name')
      .eq('id', workflowId)
      .single()

    if (!workflow) {
      return NextResponse.json(
        { error: 'Workflow not found' },
        { status: 404 }
      )
    }

    // Create execution history entry (status: processing)
    const { data: execution, error: executionError } = await supabase
      .from('execution_history')
      .insert([
        {
          execution_id: executionId,
          user_id: userId,
          workflow_id: workflowId,
          workflow_name: workflow.name,
          status: 'processing',
          inputs: inputs,
        },
      ])
      .select()
      .single()

    if (executionError) {
      return NextResponse.json(
        { error: 'Failed to create execution record' },
        { status: 500 }
      )
    }

    // In production, this would call the actual n8n webhook
    // For demo purposes, we'll simulate a successful response
    const n8nWebhookUrl = `${process.env.N8N_WEBHOOK_BASE_URL || 'https://n8n-demo.com/webhook'}/${webhookId}`
    
    let webhookResult
    let executionStatus = 'success'
    let errorMessage = null
    
    try {
      // Simulate webhook call with timeout
      // In production: const webhookResponse = await fetch(n8nWebhookUrl, { method: 'POST', body: JSON.stringify({ userId, inputs }), headers: { 'Content-Type': 'application/json' } })
      
      // Simulate processing delay
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Generate mock result based on workflow type
      webhookResult = generateMockResult(workflowId, inputs)
      
    } catch (error: any) {
      executionStatus = 'failed'
      errorMessage = error.message || 'Webhook execution failed'
      webhookResult = null
    }

    // Calculate execution time
    const executionTime = '2.3s' // In production, calculate actual time

    // Update execution history with result
    await supabase
      .from('execution_history')
      .update({
        status: executionStatus,
        result: webhookResult,
        execution_time: executionTime,
        error_message: errorMessage,
        updated_at: new Date().toISOString(),
      })
      .eq('id', execution.id)

    // Increment user's credits used (only on success)
    if (executionStatus === 'success') {
      await supabase
        .from('users')
        .update({
          credits_used: user.credits_used + 1,
          updated_at: new Date().toISOString(),
        })
        .eq('id', userId)
    }

    // Fetch updated execution record
    const { data: updatedExecution } = await supabase
      .from('execution_history')
      .select('*')
      .eq('id', execution.id)
      .single()

    return NextResponse.json({
      success: true,
      result: webhookResult,
      execution: updatedExecution,
    })
  } catch (error: any) {
    console.error('Execution error:', error)
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}

// Helper function to generate mock results for demo
function generateMockResult(workflowId: number, inputs: any) {
  switch (workflowId) {
    case 1: // Content Generator
      return {
        content: `# ${inputs.topic || 'Sample Topic'}\n\nThis is a professionally generated article about ${inputs.topic}. The content has been optimized for ${inputs.tone || 'professional'} tone and includes all the keywords you specified.\n\n## Key Points\n\n- High-quality AI-generated content\n- SEO optimized\n- Engaging and informative\n\nWord count: ${inputs.wordCount || 500} words`,
        wordCount: parseInt(inputs.wordCount) || 500,
        keywords_used: inputs.keywords?.split(',').map((k: string) => k.trim()) || [],
        tone: inputs.tone || 'Professional',
      }

    case 2: // Image Analyzer
      return {
        analysis_type: inputs.analysisType || 'Full Analysis',
        detected_objects: ['person', 'laptop', 'coffee mug', 'desk'],
        scene: 'Indoor office workspace',
        description: 'A professional workspace featuring a person working on a laptop with a coffee mug nearby.',
        confidence: 0.95,
        tags: ['office', 'workspace', 'professional', 'technology'],
      }

    case 3: // Data Processor
      return {
        rows_processed: 1547,
        insights: [
          'Average value: $45.67',
          'Peak period: March 2024',
          'Growth trend: +15% YoY',
        ],
        statistics: {
          mean: 45.67,
          median: 43.21,
          std_dev: 12.34,
        },
        visualization_url: 'https://example.com/chart.png',
      }

    case 4: // Email Automation
      return {
        emails_sent: inputs.recipientList?.split('\n').filter((e: string) => e.trim()).length || 0,
        status: 'Queued for delivery',
        schedule: inputs.schedule || 'Send Now',
        estimated_delivery: inputs.schedule === 'Send Now' ? 'Within 5 minutes' : 'As scheduled',
      }

    default:
      return {
        message: 'Workflow executed successfully',
        data: inputs,
        timestamp: new Date().toISOString(),
      }
  }
}
